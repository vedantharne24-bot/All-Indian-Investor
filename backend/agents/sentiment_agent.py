import os
import requests
import json
import yfinance as yf
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
NEWS_API_KEY = os.getenv("NEWS_API_KEY")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def analyze_sentiment(symbol: str):
    print(f"📰 Agent 5 (Market Mood) scanning targeted news for: {symbol}...")
    
    if not NEWS_API_KEY or not GEMINI_API_KEY:
        return {"error": "NewsAPI or Gemini API Key missing from .env file."}

    try:
        # 1. SMART COMPANY NAME EXTRACTION
        # Get the actual company name to avoid grabbing movie/pop-culture news
        stock = yf.Ticker(symbol)
        company_name = stock.info.get('shortName', symbol.replace('.NS', ''))
        
        # Clean up the name for the search query (grab first 2 words max)
        words = company_name.split(' ')
        search_query = f"{words[0]} {words[1]}" if len(words) > 1 else words[0]
        search_query = search_query.replace(',', '').replace('.', '')

        # Force NewsAPI to only look for financial contexts
        url = f"https://newsapi.org/v2/everything?q=\"{search_query}\" AND (stock OR market OR finance OR business OR shares)&language=en&sortBy=publishedAt&apiKey={NEWS_API_KEY}"
        
        response = requests.get(url)
        data = response.json()
        
        if data.get("status") != "ok":
            return {"error": "Failed to fetch news. Check NewsAPI limits."}
            
        articles = data.get("articles", [])[:6] # Top 6 articles
        headlines = [article["title"] for article in articles if article.get("title") and "[Removed]" not in article["title"]]
        
        if not headlines:
            headlines = [f"No highly relevant financial news found recently for {company_name}."]

        # 2. JSON PROMPT ENGINEERING FOR FOMO ANALYSIS
        headlines_text = "\n- ".join(headlines)
        
        model = genai.GenerativeModel('gemini-2.5-flash')
        prompt = f"""
        You are an expert behavioral finance analyst. Read these recent news headlines for the stock {symbol} ({company_name}):
        
        {headlines_text}
        
        Analyze the "Market Mood" and "FOMO (Fear Of Missing Out)" or "Panic" levels.
        Respond EXACTLY in this JSON format, and nothing else. Do not use markdown formatting like ```json.
        {{
            "sentiment": "BULLISH, BEARISH, or NEUTRAL",
            "score": <number between 1 to 100 representing FOMO/Hype level (1=Extreme Panic, 100=Extreme FOMO)>,
            "fomo_analysis": "A detailed 3-4 sentence paragraph explaining exactly WHY the market feels this way right now based on the headlines. Explain the psychology of the retail investors.",
            "news_impact": [
                "Bullet point 1 explaining the financial impact of a specific headline",
                "Bullet point 2 explaining the financial impact of another headline"
            ]
        }}
        """
        
        ai_response = model.generate_content(prompt).text.strip()
        
        # Clean JSON markdown if present
        if ai_response.startswith("```json"):
            ai_response = ai_response[7:-3].strip()
        elif ai_response.startswith("```"):
            ai_response = ai_response[3:-3].strip()
            
        parsed_data = json.loads(ai_response)
        
        return {
            "stock": symbol,
            "company_name": company_name,
            "sentiment": parsed_data.get("sentiment", "NEUTRAL"),
            "score": parsed_data.get("score", 50),
            "fomo_analysis": parsed_data.get("fomo_analysis", "Analysis unavailable."),
            "news_impact": parsed_data.get("news_impact", []),
            "headlines": headlines
        }

    except Exception as e:
        return {"error": f"Sentiment Analysis failed: {str(e)}"}