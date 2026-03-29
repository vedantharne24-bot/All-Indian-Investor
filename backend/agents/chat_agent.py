import os
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

# Setup environment variables
BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def chat_with_market_ai(message: str, context: dict = None):
    """
    Agent 8: Global Chat Assistant (CIO Persona)
    """
    try:
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        # Extract dashboard context if available, but treat it as optional background info
        symbol = context.get('symbol', 'Unknown') if context else 'Unknown'
        price = context.get('price', 'N/A') if context else 'N/A'
        
        prompt = f"""
        You are an elite Wall Street Chief Investment Officer and Quantitative Analyst. 
        You are currently advising a Pro-Tier client. Your tone is authoritative, highly systematic, objective, and strictly analytical. 
        Do not sound like a generic AI assistant. Sound like a seasoned financial expert giving a briefing.

        User Query: "{message}"

        DASHBOARD CONTEXT: The user is currently viewing the terminal for {symbol} (Price: ₹{price}). 
        - If the user's query is about {symbol} or relates to it, use this context. 
        - If the user's query is about ANY OTHER stock, macroeconomics, IPOs, or general finance, completely IGNORE the dashboard context and answer their specific question.

        RULES FOR YOUR RESPONSE:
        1. Be systematic. Do not write giant walls of text. 
        2. Use structured paragraphs and clear, readable bullet points for your analysis.
        3. Use professional financial terminology correctly (e.g., liquidity, alpha, beta, headwinds, technical support/resistance).
        4. Focus on data, market mechanics, and institutional viewpoints rather than basic retail advice.
        5. Always conclude with a definitive, objective summary or a clear risk assessment.
        6. Do not use asterisks (**) or markdown formatting. Use standard text spacing and dashes (-) for bullet points.
        """
        
        response = model.generate_content(prompt).text.strip()
        
        # Returning multiple keys ensures the React frontend catches the text 
        # no matter what variable it is looking for (Fixes the blank bubble bug!)
        return {
            "status": "success",
            "reply": response,
            "response": response,
            "message": response,
            "text": response,
            "answer": response
        }

    except Exception as e:
        error_msg = f"System Error: Unable to process financial query at this time. Diagnostic code: {str(e)}"
        print(error_msg)
        return {
            "status": "error",
            "error": str(e),
            "reply": error_msg,
            "response": error_msg,
            "message": error_msg,
            "text": error_msg,
            "answer": error_msg
        }