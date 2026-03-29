import os
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

# 1. Load our secret Gemini API Key
BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# 2. Configure the Google AI library
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def generate_executive_summary(symbol: str, tech_data: dict, news_data: dict):
    print(f"🧠 Agent 3 (Chief Analyst) generating report for: {symbol}...")
    
    if not GEMINI_API_KEY:
        return {"error": "Gemini API Key missing from .env file."}

    try:
        # We are using Gemini Flash - it is incredibly fast and smart
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        # 3. The Prompt Engineering: We tell the AI exactly how to act and what data to read
        prompt = f"""
        You are a highly experienced, professional stock market analyst working for an elite Indian hedge fund. 
        I need a short, punchy executive summary (max 3 sentences) advising a trader on the stock {symbol}.
        
        Here is the live technical data from our quantitative agent:
        - Current Price: ₹{tech_data.get('current_price', 'N/A')}
        - Technical Signal: {tech_data.get('signal', 'N/A')}
        - Breakout Confidence: {tech_data.get('confidence_score', 'N/A')}
        
        Here is the live news sentiment from our NLP agent:
        - Overall Market Mood: {news_data.get('sentiment', 'N/A')}
        - Sentiment Score: {news_data.get('score', 'N/A')}/100
        - Latest Headlines: {news_data.get('headlines', [])}
        
        Write a brief, confident, and highly professional recommendation. Do not use bullet points or markdown styling, just a clean paragraph.
        """
        
        # 4. Send the prompt to Google's servers and wait for the AI to write the response
        response = model.generate_content(prompt)
        
        return {"summary": response.text.strip()}
        
    except Exception as e:
        return {"error": f"AI Generation failed: {str(e)}"}