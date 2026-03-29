import os
import requests
from dotenv import load_dotenv
from pathlib import Path

# 1. Safely load our secret API keys from the .env file
BASE_DIR = Path(__file__).resolve().parent.parent
env_file = BASE_DIR / ".env"
load_dotenv(env_file)

NEWS_API_KEY = os.getenv("NEWS_API_KEY")

def fetch_financial_news(query="Indian Stock Market"):
    print(f"📰 Searching for latest news about: '{query}'...")
    
    # 2. This is the exact web address NewsAPI tells us to use
    url = "https://newsapi.org/v2/everything"
    
    # 3. We pack our search terms and our secret key into a dictionary
    parameters = {
        "q": query,
        "language": "en",
        "sortBy": "publishedAt", # Get the absolute newest articles first
        "pageSize": 3,           # Just get the top 3 articles for now
        "apiKey": NEWS_API_KEY
    }
    
    try:
        # 4. We send the request over the internet
        response = requests.get(url, params=parameters)
        data = response.json()
        
        # 5. Check if the server accepted our key
        if data.get("status") == "ok":
            articles = data.get("articles", [])
            print("\n✅ Top 3 Latest Headlines:\n" + "-"*30)
            
            for index, article in enumerate(articles, start=1):
                title = article.get("title")
                source = article.get("source", {}).get("name")
                print(f"{index}. {title} (Source: {source})")
            print("-" * 30 + "\n")
        else:
            print(f"❌ NewsAPI Error: {data.get('message')}")
            
    except Exception as e:
        print(f"❌ Connection Error: {e}")

# This runs the test when we execute the file
if __name__ == "__main__":
    if not NEWS_API_KEY:
        print("🚨 ERROR: Python cannot find your NEWS_API_KEY in the .env file!")
    else:
        fetch_financial_news("NSE India OR BSE India")