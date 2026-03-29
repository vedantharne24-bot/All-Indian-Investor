import os
import yfinance as yf
import numpy as np
import pandas as pd
import google.generativeai as genai
from google.api_core.exceptions import ResourceExhausted
from dotenv import load_dotenv
from pathlib import Path

# Setup
BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def analyze_risk(symbol: str):
    try:
        stock = yf.Ticker(symbol)
        
        # Pull 1 year of daily history to calculate OUR OWN bulletproof metrics
        df = stock.history(period="1y")
        if df.empty:
            raise ValueError("No price history found for this symbol.")

        info = stock.info
        current_price = df['Close'].iloc[-1]

        # 1. & 2. Fundamentals (The only two we trust from info)
        beta = info.get("beta", "N/A")
        pe_ratio = info.get("trailingPE", "N/A")
        beta_str = str(round(beta, 2)) if isinstance(beta, (int, float)) else str(beta)
        pe_str = str(round(pe_ratio, 2)) if isinstance(pe_ratio, (int, float)) else str(pe_ratio)

        # 3. Annualized Volatility (Mathematical Price Fluctuation)
        daily_returns = df['Close'].pct_change().dropna()
        ann_volatility = daily_returns.std() * np.sqrt(252) * 100
        volatility_str = f"{ann_volatility:.2f}%"

        # 4. Value at Risk (VaR 95%) - The expected worst daily loss
        var_95 = np.percentile(daily_returns, 5) * 100
        var_str = f"{var_95:.2f}%"

        # 5. 52-Week Drawdown
        high_52w = df['High'].max()
        drawdown = ((current_price - high_52w) / high_52w) * 100
        drawdown_str = f"{drawdown:.2f}%"

        # 6. Trend Risk (Distance from 200 SMA)
        if len(df) >= 200:
            sma_200 = df['Close'].rolling(window=200).mean().iloc[-1]
            trend_dist = ((current_price - sma_200) / sma_200) * 100
            trend_str = f"{trend_dist:.2f}%"
        else:
            trend_str = "N/A (New Stock)"

        # 7. Liquidity Risk (20-Day Average Volume)
        avg_vol = df['Volume'].tail(20).mean()
        if avg_vol > 1000000:
            liquidity_str = f"{avg_vol/1000000:.1f}M"
        else:
            liquidity_str = f"{avg_vol/1000:.1f}K"

        # 8. RSI (14) - Overbought/Oversold Risk
        delta = df['Close'].diff()
        gain = (delta.where(delta > 0, 0)).rolling(window=14).mean().iloc[-1]
        loss = (-delta.where(delta < 0, 0)).rolling(window=14).mean().iloc[-1]
        rs = gain / loss if loss != 0 else 0
        rsi = 100 - (100 / (1 + rs)) if loss != 0 else 100
        rsi_str = f"{rsi:.1f}"

        # Setup UI Badge Color Logic
        volatility_badge = "High" if ann_volatility > 40 else ("Low" if ann_volatility < 20 else "Medium")

        # ---------------------------------------------------------
        # THE AI PROMPT
        # ---------------------------------------------------------
        prompt = f"""
        You are a friendly, expert quantitative risk manager. Your client is an everyday retail investor in the Indian Stock Market.
        Explain the mathematical risks of {symbol} in plain, simple English.

        Here are 8 live quantitative data points calculated from the price history:
        1. Annualized Volatility: {volatility_str} (How wildly it swings)
        2. Value at Risk (95%): {var_str} (The expected worst daily drop 95% of the time)
        3. Drawdown from Peak: {drawdown_str}
        4. Trend Distance (vs 200-Day SMA): {trend_str}
        5. 14-Day RSI: {rsi_str} (Over 70 is overbought, under 30 is oversold)
        6. Liquidity (Daily Volume): {liquidity_str} shares
        7. Beta: {beta_str}
        8. P/E Ratio: {pe_str}

        RULES FOR YOUR RESPONSE:
        - Keep it EXTREMELY CONCISE and easy to read.
        - Pick the 3 most dangerous or notable metrics from the list above.
        - For each of the 3, write exactly TWO short sentences: 
          Sentence 1: "The Risk: [Explain the danger simply]"
          Sentence 2: "The Safeguard: [Explain exactly what the investor should do to protect themselves]"
        - Use dashes (-) for bullet points. Do not use markdown asterisks (**).
        """

        if GEMINI_API_KEY:
            model = genai.GenerativeModel('gemini-2.5-flash')
            response = model.generate_content(prompt).text.strip()
        else:
            response = "API Key missing. Unable to generate AI Risk Report."

        return {
            "symbol": symbol,
            "volatility_risk": volatility_badge,
            "ann_volatility": volatility_str,
            "var_95": var_str,
            "drawdown": drawdown_str,
            "trend_dist": trend_str,
            "rsi": rsi_str,
            "liquidity": liquidity_str,
            "beta": beta_str,
            "pe_ratio": pe_str,
            "risk_summary": response
        }

    except ResourceExhausted:
        return {
            "symbol": symbol, "volatility_risk": "Standby", "ann_volatility": "N/A", "var_95": "N/A", "drawdown": "N/A",
            "trend_dist": "N/A", "rsi": "N/A", "liquidity": "N/A", "beta": "N/A", "pe_ratio": "N/A",
            "risk_summary": "API Rate Limit active. The Risk Guardian needs 30 seconds to cool down. Your capital is safe; please hold."
        }
    except Exception as e:
        return {
            "symbol": symbol, "volatility_risk": "Error", "ann_volatility": "N/A", "var_95": "N/A", "drawdown": "N/A",
            "trend_dist": "N/A", "rsi": "N/A", "liquidity": "N/A", "beta": "N/A", "pe_ratio": "N/A",
            "risk_summary": f"System Diagnostics: Unable to calculate quant risk. Diagnostic Code: {str(e)}"
        }