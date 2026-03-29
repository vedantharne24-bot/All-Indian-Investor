import os
import json
import yfinance as yf
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def generate_executive_summary(symbol: str):
    print(f"👔 Agent 3 (Chief Analyst) running 8-factor deep dive for: {symbol}...")
    
    try:
        # Fetch some basic context for the AI
        stock = yf.Ticker(symbol)
        info = stock.info
        current_price = info.get('currentPrice', info.get('regularMarketPrice', 'N/A'))
        sector = info.get('sector', 'N/A')
        
        if not GEMINI_API_KEY:
            return {"error": "Gemini API Key missing from .env file."}

        model = genai.GenerativeModel('gemini-2.5-flash')
        
        # PROMPT ENGINEERING: Force the AI to return strict JSON
        prompt = f"""
        You are the Chief AI Investment Analyst. Perform a deep-dive analysis on {symbol} (Sector: {sector}, Current Price: ₹{current_price}).
        Evaluate the stock based on exactly 8 critical factors (e.g., Trend, Momentum, Volume, Fundamentals, Sector Strength, Volatility, Institutional Activity, Macro Environment).
        
        Respond EXACTLY in this JSON format, and nothing else. Do not use markdown blocks like ```json.
        {{
            "factors": [
                {{
                    "name": "Factor Name",
                    "status": "Bullish, Bearish, or Neutral",
                    "explanation": "Explain this in 1 simple sentence for a beginner."
                }}
            ],
            "deep_analysis": "A detailed 3-4 sentence paragraph analyzing the overall technical and fundamental picture.",
            "verdict": "A 1-2 sentence final verdict, written extremely simply so a common man can understand exactly what to do."
        }}
        """
        
        response = model.generate_content(prompt)
        raw_text = response.text.strip()
        
        # Safety cleaner in case the AI wraps the response in markdown blocks
        if raw_text.startswith("```json"):
            raw_text = raw_text[7:-3].strip()
        elif raw_text.startswith("```"):
            raw_text = raw_text[3:-3].strip()
            
        data = json.loads(raw_text)
        
        return {
            "stock": symbol,
            "factors": data.get("factors", []),
            "deep_analysis": data.get("deep_analysis", ""),
            "verdict": data.get("verdict", "")
        }
        
    except Exception as e:
        return {"error": f"Analyst report failed: {str(e)}"}