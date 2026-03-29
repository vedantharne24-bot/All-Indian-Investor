import os
import yfinance as yf
import pandas as pd
import numpy as np
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

# Setup
BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

# ==========================================
# 1. CORE MATHEMATICS (Used by both Screeners)
# ==========================================
def calculate_all_indicators(df):
    """Calculates a massive dictionary of indicators for both preset and custom screening."""
    # Price & Volume
    df['Volume'] = df.get('Volume', 0)
    df['20d_High'] = df['Close'].shift(1).rolling(window=20).max()
    df['20d_Low'] = df['Close'].shift(1).rolling(window=20).min()
    
    # RSI (14)
    delta = df['Close'].diff()
    gain = (delta.where(delta > 0, 0)).rolling(window=14).mean()
    loss = (-delta.where(delta < 0, 0)).rolling(window=14).mean()
    rs = gain / loss
    df['RSI'] = 100 - (100 / (1 + rs))
    
    # MACD
    df['EMA12'] = df['Close'].ewm(span=12, adjust=False).mean()
    df['EMA26'] = df['Close'].ewm(span=26, adjust=False).mean()
    df['MACD'] = df['EMA12'] - df['EMA26']
    df['Signal'] = df['MACD'].ewm(span=9, adjust=False).mean()
    
    # Bollinger Bands
    df['SMA20'] = df['Close'].rolling(window=20).mean()
    df['STD20'] = df['Close'].rolling(window=20).std()
    df['Upper_BB'] = df['SMA20'] + (df['STD20'] * 2)
    df['Lower_BB'] = df['SMA20'] - (df['STD20'] * 2)
    
    # Moving Averages
    df['EMA20'] = df['Close'].ewm(span=20, adjust=False).mean()
    df['EMA50'] = df['Close'].ewm(span=50, adjust=False).mean()
    df['SMA200'] = df['Close'].rolling(window=200).mean()
    
    return df

# ==========================================
# 2. PRESET 5-STRATEGY SCREENER
# ==========================================
def backtest_strategy(df, strategy_name):
    if strategy_name == "Volatility Breakout":
        df['Trigger'] = df['Close'] > df['20d_High']
    elif strategy_name == "Oversold Bounce":
        df['Trigger'] = (df['RSI'] < 35) & (df['Close'] > df['Close'].shift(1))
    elif strategy_name == "MACD Golden Cross":
        df['Trigger'] = (df['MACD'].shift(1) < df['Signal'].shift(1)) & (df['MACD'] > df['Signal'])
    elif strategy_name == "Bollinger Breakout":
        df['Trigger'] = (df['Close'].shift(1) <= df['Upper_BB'].shift(1)) & (df['Close'] > df['Upper_BB'])
    elif strategy_name == "EMA-50 Trend Bounce":
        df['Trigger'] = (df['Close'] > df['SMA200']) & (df['Low'] <= df['EMA50']) & (df['Close'] > df['EMA50'])
    else:
        df['Trigger'] = False
        
    df['Forward_5d_Return'] = df['Close'].shift(-5) / df['Close'] - 1
    trades = df[df['Trigger'] == True].dropna()
    
    if len(trades) == 0: return 0, 0, 0
    
    winning_trades = len(trades[trades['Forward_5d_Return'] > 0])
    win_rate = (winning_trades / len(trades)) * 100
    avg_return = trades['Forward_5d_Return'].mean() * 100
    
    return len(trades), win_rate, avg_return

def run_market_screener():
    print("📡 Initiating 5-Strategy Preset Scan...")
    
    # Fast Nifty subset for testing
    watch_universe = [
        'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'ICICIBANK.NS', 
        'SBIN.NS', 'BHARTIARTL.NS', 'ITC.NS', 'LT.NS', 'BAJFINANCE.NS',
        'TATAMOTORS.NS', 'SUNPHARMA.NS', 'NTPC.NS', 'MARUTI.NS', 'ONGC.NS',
        'AXISBANK.NS', 'ASIANPAINT.NS', 'KOTAKBANK.NS', 'TITAN.NS', 'WIPRO.NS'
    ]
    
    opportunities = []
    
    for symbol in watch_universe:
        try:
            df = yf.download(symbol, period="2y", progress=False)
            if df.empty or len(df) < 200: continue
                
            close_prices = df['Close'].squeeze() if isinstance(df.columns, pd.MultiIndex) else df['Close']
            low_prices = df['Low'].squeeze() if isinstance(df.columns, pd.MultiIndex) else df['Low']
            
            df_clean = pd.DataFrame({'Close': close_prices, 'Low': low_prices})
            df_clean = calculate_all_indicators(df_clean)
            
            trigger_name = None
            if df_clean['Close'].iloc[-1] > df_clean['20d_High'].iloc[-1]:
                trigger_name = "Volatility Breakout"
            elif df_clean['RSI'].iloc[-1] < 35 and df_clean['Close'].iloc[-1] > df_clean['Close'].iloc[-2]:
                trigger_name = "Oversold Bounce"
            elif df_clean['MACD'].iloc[-2] < df_clean['Signal'].iloc[-2] and df_clean['MACD'].iloc[-1] > df_clean['Signal'].iloc[-1]:
                trigger_name = "MACD Golden Cross"
            elif df_clean['Close'].iloc[-2] <= df_clean['Upper_BB'].iloc[-2] and df_clean['Close'].iloc[-1] > df_clean['Upper_BB'].iloc[-1]:
                trigger_name = "Bollinger Breakout"
            elif df_clean['Close'].iloc[-1] > df_clean['SMA200'].iloc[-1] and df_clean['Low'].iloc[-1] <= df_clean['EMA50'].iloc[-1] and df_clean['Close'].iloc[-1] > df_clean['EMA50'].iloc[-1]:
                trigger_name = "EMA-50 Trend Bounce"

            if trigger_name:
                print(f"🚨 {trigger_name} Detected on {symbol}!")
                total_trades, win_rate, avg_return = backtest_strategy(df_clean.copy(), trigger_name)
                
                if win_rate >= 50:
                    current_close = float(df_clean['Close'].iloc[-1])
                    company_name = symbol.replace('.NS', '')
                    
                    explanation = "AI translation unavailable."
                    if GEMINI_API_KEY:
                        model = genai.GenerativeModel('gemini-2.5-flash')
                        prompt = f"""
                        The stock {company_name} ({symbol}) just triggered a '{trigger_name}' algorithmic strategy at ₹{round(current_close, 2)}.
                        Historically over the last 2 years, this specific setup has a {round(win_rate, 1)}% win rate.
                        Write a 2-sentence plain-English explanation for a retail trader about how this specific strategy works mathematically and what it implies for momentum.
                        """
                        explanation = model.generate_content(prompt).text.strip()
                    
                    opportunities.append({
                        "symbol": symbol,
                        "pattern": trigger_name,
                        "current_price": round(current_close, 2),
                        "total_historical_trades": total_trades,
                        "win_rate": round(win_rate, 1),
                        "avg_5d_return": round(avg_return, 2),
                        "ai_explanation": explanation
                    })
                    
        except Exception as e: continue
            
    opportunities = sorted(opportunities, key=lambda x: x['win_rate'], reverse=True)
    return {"scanned_count": len(watch_universe), "opportunities": opportunities}

# ==========================================
# 3. CUSTOM RULE BUILDER SCREENER
# ==========================================
def backtest_custom_rules(df, rules):
    combined_condition = pd.Series(True, index=df.index)

    for rule in rules:
        ind = rule['indicator']
        op = rule['operator']
        val = rule['value']

        if isinstance(val, str) and val in df.columns:
            target = df[val]
        else:
            try: target = float(val)
            except: target = 0

        if op == '>': current_cond = df[ind] > target
        elif op == '<': current_cond = df[ind] < target
        elif op == '==': current_cond = df[ind] == target
        elif op == 'CROSS_ABOVE':
            if isinstance(target, pd.Series):
                current_cond = (df[ind].shift(1) <= target.shift(1)) & (df[ind] > target)
            else:
                current_cond = (df[ind].shift(1) <= target) & (df[ind] > target)
        elif op == 'CROSS_BELOW':
            if isinstance(target, pd.Series):
                current_cond = (df[ind].shift(1) >= target.shift(1)) & (df[ind] < target)
            else:
                current_cond = (df[ind].shift(1) >= target) & (df[ind] < target)
        else:
            current_cond = pd.Series(True, index=df.index)

        combined_condition = combined_condition & current_cond

    df['Trigger'] = combined_condition
    df['Forward_5d_Return'] = df['Close'].shift(-5) / df['Close'] - 1
    
    trades = df[df['Trigger'] == True].dropna()
    if len(trades) == 0: return False, 0, 0, 0
    
    winning_trades = len(trades[trades['Forward_5d_Return'] > 0])
    win_rate = (winning_trades / len(trades)) * 100
    avg_return = trades['Forward_5d_Return'].mean() * 100
    
    triggered_today = df['Trigger'].iloc[-1]
    return triggered_today, len(trades), win_rate, avg_return

def run_custom_market_screener(rules):
    print(f"📡 Initiating Custom Rules Engine: {rules}")
    
   # The Nifty 200 Universe (Highly Liquid Large & Mid-Cap NSE Stocks)
    watch_universe = [
        'ABB.NS', 'ACC.NS', 'AUBANK.NS', 'ADANIENSOL.NS', 'ADANIENT.NS', 'ADANIGREEN.NS', 'ADANIPORTS.NS', 'ADANIPOWER.NS', 'ATGL.NS', 'AWL.NS',
        'ABCAPITAL.NS', 'ABFRL.NS', 'ALKEM.NS', 'AMBUJACEM.NS', 'APOLLOHOSP.NS', 'APOLLOTYRE.NS', 'ASHOKLEY.NS', 'ASIANPAINT.NS', 'ASTRAL.NS', 'AUROPHARMA.NS',
        'DMART.NS', 'BAJAJ-AUTO.NS', 'BAJFINANCE.NS', 'BAJAJFINSV.NS', 'BAJAJHLDNG.NS', 'BALKRISIND.NS', 'BANDHANBNK.NS', 'BANKBARODA.NS', 'BANKINDIA.NS', 'MAHABANK.NS',
        'BATAINDIA.NS', 'BERGEPAINT.NS', 'BEL.NS', 'BHARATFORG.NS', 'BHEL.NS', 'BPCL.NS', 'BHARTIARTL.NS', 'BIOCON.NS', 'BOSCHLTD.NS', 'BRITANNIA.NS',
        'CGPOWER.NS', 'CANBK.NS', 'CHOLAFIN.NS', 'CIPLA.NS', 'COALINDIA.NS', 'COFORGE.NS', 'COLPAL.NS', 'CONCOR.NS', 'COROMANDEL.NS', 'CROMPTON.NS',
        'CUMMINSIND.NS', 'DLF.NS', 'DABUR.NS', 'DALBHARAT.NS', 'DEEPAKNTR.NS', 'DELHIVERY.NS', 'DIVISLAB.NS', 'DIXON.NS', 'LALPATHLAB.NS', 'DRREDDY.NS',
        'EICHERMOT.NS', 'ESCORTS.NS', 'EXIDEIND.NS', 'NYKAA.NS', 'FEDERALBNK.NS', 'FACT.NS', 'FORTIS.NS', 'GAIL.NS', 'GMRINFRA.NS', 'GLENMARK.NS',
        'GODREJCP.NS', 'GODREJPROP.NS', 'GRASIM.NS', 'GUJGASLTD.NS', 'HCLTECH.NS', 'HDFCAMC.NS', 'HDFCBANK.NS', 'HDFCLIFE.NS', 'HAVELLS.NS', 'HEROMOTOCO.NS',
        'HINDALCO.NS', 'HAL.NS', 'HINDPETRO.NS', 'HINDUNILVR.NS', 'HINDZINC.NS', 'ICICIBANK.NS', 'ICICIGI.NS', 'ICICIPRULI.NS', 'IDBI.NS', 'IDFCFIRSTB.NS',
        'ITC.NS', 'INDIANB.NS', 'INDHOTEL.NS', 'IOC.NS', 'IRCTC.NS', 'IRFC.NS', 'INDIGOPNTS.NS', 'IGL.NS', 'INDUSINDBK.NS', 'NAUKRI.NS',
        'INFY.NS', 'INDIGO.NS', 'IPCALAB.NS', 'JSWENERGY.NS', 'JSWSTEEL.NS', 'JINDALSTEL.NS', 'JIOFIN.NS', 'JUBLFOOD.NS', 'KALYANKJIL.NS', 'KOTAKBANK.NS',
        'KPITTECH.NS', 'L&TFH.NS', 'LTTS.NS', 'LICHSGFIN.NS', 'LTI.NS', 'LT.NS', 'LAURUSLABS.NS', 'LUPIN.NS', 'MRF.NS', 'LODHA.NS',
        'M&MFIN.NS', 'M&M.NS', 'MANAPPURAM.NS', 'MARICO.NS', 'MARUTI.NS', 'MFSL.NS', 'MAXHEALTH.NS', 'MAZDOCK.NS', 'METROBRAND.NS', 'MUTHOOTFIN.NS',
        'NHPC.NS', 'NMDC.NS', 'NTPC.NS', 'NATIONALUM.NS', 'NAVINFLUOR.NS', 'NESTLEIND.NS', 'OBEROIRLTY.NS', 'ONGC.NS', 'OIL.NS', 'PAYTM.NS',
        'OFSS.NS', 'POLICYBZR.NS', 'PIIND.NS', 'PAGEIND.NS', 'PATANJALI.NS', 'PERSISTENT.NS', 'PETRONET.NS', 'PIDILITIND.NS', 'PEL.NS', 'POLYCAB.NS',
        'PFC.NS', 'POWERINDIA.NS', 'PRESTIGE.NS', 'PNB.NS', 'RECLTD.NS', 'RELIANCE.NS', 'SAIL.NS', 'SBICARD.NS', 'SBILIFE.NS',
        'SBIN.NS', 'SRF.NS', 'MOTHERSON.NS', 'SHREECEM.NS', 'SHRIRAMFIN.NS', 'SIEMENS.NS', 'SONACOMS.NS', 'STARHEALTH.NS', 'SUNPHARMA.NS', 'SUNTV.NS',
        'SUPREMEIND.NS', 'SYNGENE.NS', 'TVSMOTOR.NS', 'TATACHEM.NS', 'TATACOMM.NS', 'TCS.NS', 'TATACONSUM.NS', 'TATAELXSI.NS', 'TATAMOTORS.NS', 'TATAPOWER.NS',
        'TATASTEEL.NS', 'TECHM.NS', 'TITAN.NS', 'TORNTPHARM.NS', 'TORNTPOWER.NS', 'TRENT.NS', 'TIINDIA.NS', 'UBL.NS', 'UCOBANK.NS', 'UNOMINDA.NS',
        'UPL.NS', 'ULTRACEMCO.NS', 'UNIONBANK.NS', 'VBL.NS', 'VEDL.NS', 'IDEA.NS', 'VOLTAS.NS', 'WIPRO.NS', 'YESBANK.NS', 'ZOMATO.NS', 'ZYDUSLIFE.NS'
    ]
    
    opportunities = []
    
    for symbol in watch_universe:
        try:
            df = yf.download(symbol, period="2y", progress=False)
            if df.empty or len(df) < 200: continue
                
            close_prices = df['Close'].squeeze() if isinstance(df.columns, pd.MultiIndex) else df['Close']
            volume = df['Volume'].squeeze() if isinstance(df.columns, pd.MultiIndex) else df['Volume']
            
            df_clean = pd.DataFrame({'Close': close_prices, 'Volume': volume})
            df_clean = calculate_all_indicators(df_clean)
            
            triggered_today, total_trades, win_rate, avg_return = backtest_custom_rules(df_clean, rules)

            if triggered_today:
                print(f"🚨 Custom Match on {symbol}!")
                current_close = float(df_clean['Close'].iloc[-1])
                opportunities.append({
                    "symbol": symbol,
                    "pattern": "Custom UI Strategy",
                    "current_price": round(current_close, 2),
                    "total_historical_trades": total_trades,
                    "win_rate": round(win_rate, 1),
                    "avg_5d_return": round(avg_return, 2),
                    "ai_explanation": f"This asset met your custom mathematical criteria today. Historical 2-year backtest shows a {round(win_rate, 1)}% success rate for this exact setup."
                })
                    
        except Exception as e: continue
            
    opportunities = sorted(opportunities, key=lambda x: x['win_rate'], reverse=True)
    return {"scanned_count": len(watch_universe), "opportunities": opportunities}