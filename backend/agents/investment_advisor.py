import os
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def generate_investment_plan(risk: str, income: str, horizon: str, goals: str):
    print(f"👔 Agent 3 (Investment Advisor) generating custom plan...")
    
    if not GEMINI_API_KEY:
        return {"error": "Gemini API Key missing from .env file."}

    try:
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        prompt = f"""
        You are an elite, highly personalized AI Wealth Manager for the Indian stock market.
        Create a custom portfolio plan based strictly on this user's profile:
        - Risk Tolerance: {risk}
        - Income Level: {income}
        - Investment Horizon: {horizon}
        - Financial Goals: {goals}

        Respond directly to the user with a structured, professional plan. You MUST include:
        1. Portfolio Allocation (Percentages in Large Cap, Mid Cap, Small Cap, Debt, Gold, etc.)
        2. Sector Diversification Strategy
        3. 3 to 5 Specific Indian Stock Suggestions (with their NSE symbols) that perfectly match this exact profile.

        Format your response cleanly using plain text with clear line breaks. Do not use asterisks or complex markdown syntax.
        """
        
        response = model.generate_content(prompt)
        return {"plan": response.text.strip()}
        
    except Exception as e:
        return {"error": f"AI Generation failed: {str(e)}"}