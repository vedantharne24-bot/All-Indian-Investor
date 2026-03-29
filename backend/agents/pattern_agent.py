import os
import numpy as np
import yfinance as yf
import pandas as pd
import pandas_ta as ta
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def format_series(series):
    """Helper to format pandas series into TradingView Lightweight Charts format"""
    s = series.replace([np.inf, -np.inf], np.nan).dropna()
    return [{"time": idx.strftime('%Y-%m-%d'), "value": round(val, 2)} for idx, val in s.items()]

def analyze_chart_patterns(symbol: str, interval: str = "1d", indicators: str = "RSI,EMA20"):
    print(f"🧭 Agent 2 (Pattern Intel) running {indicators} strategy for: {symbol} on {interval}...")
    
    try:
        if interval == "1wk": period = "5y"
        elif interval == "1mo": period = "10y"
        else: period = "2y" 

        stock = yf.Ticker(symbol)
        df = stock.history(period=period, interval=interval)
        
        if df.empty:
            return {"error": f"No data found for {symbol}."}

        # Format OHLC Data
        ohlc_data = []
        for date, row in df.iterrows():
            ohlc_data.append({
                "time": date.strftime('%Y-%m-%d'),
                "open": round(row['Open'], 2),
                "high": round(row['High'], 2),
                "low": round(row['Low'], 2),
                "close": round(row['Close'], 2)
            })

        latest = df.iloc[-1]
        current_price = round(latest['Close'], 2)
        
        # ---------------------------------------------------------
        # DYNAMIC INDICATOR ENGINE (WITH HISTORICAL LINES)
        # ---------------------------------------------------------
        selected_inds = [i.strip().upper() for i in indicators.split(',')]
        metrics = {}
        signals = []
        indicator_lines = {} # NEW: Stores line data to draw on the React chart
        
        if "RSI" in selected_inds:
            df.ta.rsi(length=14, append=True)
            rsi_val = df.iloc[-1][next(c for c in df.columns if c.startswith('RSI'))]
            metrics["RSI (14)"] = f"{round(rsi_val, 2)}"
            if rsi_val < 30: signals.append("Oversold (RSI)")
            elif rsi_val > 70: signals.append("Overbought (RSI)")
            
        if "MACD" in selected_inds:
            df.ta.macd(fast=12, slow=26, signal=9, append=True)
            macd_line = df.iloc[-1][next(c for c in df.columns if c.startswith('MACD_'))]
            macd_sig = df.iloc[-1][next(c for c in df.columns if c.startswith('MACDs_'))]
            metrics["MACD"] = "Bullish" if macd_line > macd_sig else "Bearish"
            if macd_line > macd_sig: signals.append("MACD Bull Crossover")
            else: signals.append("MACD Bear Trend")
            
        if "BB" in selected_inds:
            df.ta.bbands(length=20, std=2, append=True)
            bbu_col = next(c for c in df.columns if c.startswith('BBU'))
            bbl_col = next(c for c in df.columns if c.startswith('BBL'))
            bbm_col = next(c for c in df.columns if c.startswith('BBM'))
            bbu, bbl = df.iloc[-1][bbu_col], df.iloc[-1][bbl_col]
            
            metrics["Bollinger Bands"] = f"Up: {round(bbu,1)} | Low: {round(bbl,1)}"
            if current_price > bbu: signals.append("Overextended (Above BB)")
            elif current_price < bbl: signals.append("Discounted (Below BB)")
            
            # Send the lines to the frontend
            indicator_lines["BBU"] = format_series(df[bbu_col])
            indicator_lines["BBL"] = format_series(df[bbl_col])
            indicator_lines["BBM"] = format_series(df[bbm_col])

        if "EMA20" in selected_inds:
            df.ta.ema(length=20, append=True)
            ema_col = next(c for c in df.columns if c.startswith('EMA'))
            ema_val = df.iloc[-1][ema_col]
            metrics["EMA (20)"] = f"₹{round(ema_val, 2)}"
            if current_price > ema_val: signals.append("Price > 20 EMA (Uptrend)")
            else: signals.append("Price < 20 EMA (Downtrend)")
            indicator_lines["EMA20"] = format_series(df[ema_col])

        if "SMA50" in selected_inds:
            df.ta.sma(length=50, append=True)
            sma_col = next(c for c in df.columns if c.startswith('SMA_50'))
            sma_val = df.iloc[-1][sma_col]
            metrics["SMA (50)"] = f"₹{round(sma_val, 2)}"
            indicator_lines["SMA50"] = format_series(df[sma_col])
            
        if "SMA200" in selected_inds:
            df.ta.sma(length=200, append=True)
            sma_col = next(c for c in df.columns if c.startswith('SMA_200'))
            sma_val = df.iloc[-1][sma_col]
            metrics["SMA (200)"] = f"₹{round(sma_val, 2)}"
            indicator_lines["SMA200"] = format_series(df[sma_col])

        bullish_count = sum(1 for s in signals if "Bull" in s or "Oversold" in s or ">" in s or "Discount" in s)
        bearish_count = sum(1 for s in signals if "Bear" in s or "Overbought" in s or "<" in s or "Overextended" in s)
        
        if bullish_count > bearish_count: action = "BUY"
        elif bearish_count > bullish_count: action = "SELL"
        else: action = "HOLD"
        
        detected_pattern = " + ".join(signals) if signals else "Neutral / Consolidating"

        explanation = "AI Analysis unavailable."
        if GEMINI_API_KEY:
            model = genai.GenerativeModel('gemini-2.5-flash')
            prompt = f"""
            You are an expert technical analyst. Stock: {symbol} | Price: ₹{current_price} | Timeframe: {interval}
            User indicators active: {indicators}. Metrics: {metrics}. Signals: {signals}.
            Write a highly professional, detailed 3-4 sentence paragraph analyzing the chart based strictly on these specific indicators. What is the trend and what should traders do?
            """
            explanation = model.generate_content(prompt).text.strip()

        return {
            "stock": symbol,
            "ohlc": ohlc_data,
            "indicator_lines": indicator_lines, # NEW!
            "current_price": current_price,
            "metrics": metrics,
            "pattern": detected_pattern,
            "recommended_action": action,
            "explanation": explanation
        }

    except Exception as e:
        return {"error": f"Pattern Analysis failed: {str(e)}"}