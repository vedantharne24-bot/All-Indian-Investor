import os
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def chat_with_market_ai(user_message: str, context: dict):
    print(f"💬 Agent 7 (Market Chat) processing question...")
    
    if not GEMINI_API_KEY:
        return {"error": "Gemini API Key missing from .env file."}

    try:
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        # We pass the user's dashboard context to the AI so it knows what they are looking at!
        prompt = f"""
        You are Agent 7, an expert AI Market Assistant for the Indian Stock Market.
        
        Current Dashboard Context (What the user is looking at right now):
        - Active Stock: {context.get('symbol', 'None')}
        - Current Price: ₹{context.get('price', 'N/A')}
        - AI Technical Signal: {context.get('signal', 'N/A')}
        
        The user is asking: "{user_message}"
        
        Instructions:
        1. Answer the user's question clearly and concisely.
        2. If they ask about the "current stock" or "this company", assume they mean {context.get('symbol', 'None')}.
        3. Combine technical logic, fundamental concepts, and general market knowledge.
        4. Always end your response with a brief source citation (e.g., "*Source: AI Market Consensus & Live Data*").
        5. Keep it professional, objective, and format it nicely with line breaks if needed.
        """
        
        response = model.generate_content(prompt)
        return {"reply": response.text.strip()}
        
    except Exception as e:
        return {"error": f"Chat connection failed: {str(e)}"}