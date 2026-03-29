import yfinance as yf
import pandas as pd

def analyze_opportunity(symbol: str):
    print(f"🕵️ Agent 1 (Opportunity Radar) analyzing: {symbol}...")
    
    # 1. Fetch the last 20 days of market data
    stock = yf.Ticker(symbol)
    data = stock.history(period="20d")
    
    if data.empty or len(data) < 20:
        return {"error": "Not enough data to analyze."}

    # 2. Calculate the "Average" Volume and Price over the last 14 days
    # We use .tail(15).head(14) to get the 14 days right BEFORE today
    past_14_days = data.tail(15).head(14)
    avg_volume = past_14_days['Volume'].mean()
    
    # 3. Get Today's specific numbers
    today_data = data.iloc[-1]
    today_volume = today_data['Volume']
    today_close = today_data['Close']
    yesterday_close = data.iloc[-2]['Close']
    
    # 4. Agent Logic: Did a breakout happen?
    # Condition A: Volume is 50% higher than usual
    is_volume_spike = today_volume > (avg_volume * 1.5)
    
    # Condition B: Price went up today
    is_price_breakout = today_close > yesterday_close
    
    # 5. Calculate a basic Confidence Score (0 to 100)
    confidence_score = 50 # Base score
    if is_volume_spike:
        confidence_score += 25
    if is_price_breakout:
        confidence_score += 25
        
    # 6. Generate the Final Signal
    if is_volume_spike and is_price_breakout:
        signal = "🔥 STRONG BUY: Volume Spike + Price Breakout detected!"
    elif is_price_breakout:
        signal = "📈 MODERATE BUY: Price is rising, but normal volume."
    else:
        signal = "⏳ HOLD: No major unusual activity detected."

    # Return the final report
    return {
        "stock": symbol,
        "current_price": round(today_close, 2),
        "signal": signal,
        "confidence_score": f"{confidence_score}%",
        "details": {
            "volume_spike": bool(is_volume_spike),
            "price_breakout": bool(is_price_breakout)
        }
    }

# --- Test the Agent ---
if __name__ == "__main__":
    # Let's ask the agent to analyze Tata Power
    report = analyze_opportunity("TATAPOWER.NS")
    
    print("\n" + "="*40)
    print("🎯 AGENT 1: OPPORTUNITY REPORT")
    print("="*40)
    for key, value in report.items():
        print(f"{key.capitalize()}: {value}")
    print("="*40 + "\n")