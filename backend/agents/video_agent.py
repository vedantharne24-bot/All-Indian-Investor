import os
import asyncio
import yfinance as yf
import google.generativeai as genai

# --- CRITICAL FIX FOR FASTAPI THREADING ---
import matplotlib
matplotlib.use('Agg') # Forces Matplotlib to run silently in the background!
import matplotlib.pyplot as plt

from moviepy.editor import ImageClip, AudioFileClip, concatenate_videoclips
import edge_tts
from dotenv import load_dotenv
from pathlib import Path

# ... (rest of your code stays exactly the same)

# Setup
BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")
STATIC_DIR = BASE_DIR / "backend" / "static"
os.makedirs(STATIC_DIR, exist_ok=True)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

async def generate_pro_voice(text, output_path):
    # 'en-IN-NeerjaNeural' is a beautiful, professional Indian English female voice.
    voice = "en-IN-NeerjaNeural"
    communicate = edge_tts.Communicate(text, voice, rate="+3%") # Slight speed for TV energy
    await communicate.save(output_path)

def generate_market_video(symbol: str):
    print(f"🎬 Producing 90s Pro Broadcast for: {symbol}...")
    
    try:
        # 1. FETCH DATA
        stock = yf.Ticker(symbol)
        df = stock.history(period="1mo")
        current_price = df['Close'].iloc[-1]
        company_name = stock.info.get('shortName', symbol.replace('.NS', ''))
        
        # 2. GENERATE COMPREHENSIVE 90s SCRIPT
        model = genai.GenerativeModel('gemini-2.5-flash')
        prompt = f"""
        You are a charismatic female news anchor for a premium trading network. 
        Write a detailed 90-second TV broadcast script for {company_name} ({symbol}). 
        Current Price: ₹{round(current_price, 2)}.
        
        Structure:
        - Intro: Professional greeting and price update.
        - Analysis: Refer to the "30-day trajectory chart" visible on screen. Mention trend and momentum.
        - Institutions: Discuss FII and DII sentiment for the sector.
        - Verdict: Give a clear algorithmic outlook.
        
        Instructions: Write ONLY the spoken words. No markdown, no emojis. 
        Reference the visuals: "Looking at our charts...", "As the data suggests...", "Our algorithmic verdict shows..."
        """
        script_text = model.generate_content(prompt).text.strip()
        
        # 3. GENERATE NEURAL VOICE
        audio_path = str(STATIC_DIR / f"{symbol}_audio.mp3")
        asyncio.run(generate_pro_voice(script_text, audio_path))
        audio_clip = AudioFileClip(audio_path)
        duration = audio_clip.duration
        
        # 4. RENDER BEAUTIFUL CINEMATIC SLIDES
        # Slide 1: Breaking News Title
        plt.figure(figsize=(16, 9), facecolor='#0f172a')
        plt.axis('off')
        plt.text(0.5, 0.7, "MARKET PULSE EXCLUSIVE", color='#38bdf8', fontsize=30, ha='center', fontweight='bold')
        plt.text(0.5, 0.5, company_name, color='white', fontsize=70, ha='center', fontweight='bold')
        plt.text(0.5, 0.3, f"LIVE ₹{round(current_price, 2)}", color='#22c55e', fontsize=50, ha='center', fontweight='bold')
        slide1_path = str(STATIC_DIR / f"{symbol}_s1.png")
        plt.savefig(slide1_path, bbox_inches='tight', facecolor='#0f172a')
        plt.close()

        # Slide 2: Neon Glassmorphism Chart
        plt.figure(figsize=(16, 9), facecolor='#1e293b')
        ax = plt.axes()
        ax.set_facecolor('#1e293b')
        plt.plot(df.index, df['Close'], color='#f0abfc', linewidth=6, alpha=0.9) # Neon Fuchsia
        plt.fill_between(df.index, df['Close'], color='#f0abfc', alpha=0.1)
        plt.title(f"30-DAY INSTITUTIONAL TRACKER: {symbol}", color='white', fontsize=35, pad=30, fontweight='bold')
        plt.tick_params(colors='#64748b', labelsize=14)
        plt.grid(color='#334155', linestyle='-', linewidth=0.5)
        for spine in ax.spines.values(): spine.set_visible(False)
        slide2_path = str(STATIC_DIR / f"{symbol}_s2.png")
        plt.savefig(slide2_path, bbox_inches='tight', facecolor='#1e293b')
        plt.close()

        # Slide 3: Verdict Overlay (FIXED: style='italic' instead of italic=True)
        plt.figure(figsize=(16, 9), facecolor='#0f172a')
        plt.axis('off')
        plt.text(0.5, 0.6, "ALGORITHMIC VERDICT", color='#f43f5e', fontsize=40, ha='center', fontweight='bold')
        plt.text(0.5, 0.4, "SCENARIO ANALYSIS COMPLETE", color='white', fontsize=55, ha='center', fontweight='bold')
        plt.text(0.5, 0.2, "WATCH FOR KEY SUPPORT LEVELS", color='#94a3b8', fontsize=25, ha='center', style='italic')
        slide3_path = str(STATIC_DIR / f"{symbol}_s3.png")
        plt.savefig(slide3_path, bbox_inches='tight', facecolor='#0f172a')
        plt.close()

        # 5. ASSEMBLE 90s MULTI-SCENE VIDEO
        # Scene 1: 15%, Scene 2: 70%, Scene 3: 15%
        clip1 = ImageClip(slide1_path).set_duration(duration * 0.15).fadein(1)
        clip2 = ImageClip(slide2_path).set_duration(duration * 0.70).fadein(1)
        clip3 = ImageClip(slide3_path).set_duration(duration * 0.15).fadein(1)
        
        final_video = concatenate_videoclips([clip1, clip2, clip3], method="compose")
        final_video = final_video.set_audio(audio_clip)
        
        output_name = f"{symbol}_pro_90s.mp4"
        output_path = str(STATIC_DIR / output_name)
        
        # Render
        final_video.write_videofile(output_path, fps=24, codec="libx264", audio_codec="aac", logger=None)
        
        # Cleanup
        audio_clip.close()
        final_video.close()
        
        return {
            "status": "success",
            "video_url": f"http://127.0.0.1:8000/static/{output_name}",
            "script": script_text
        }

    except Exception as e:
        import traceback
        traceback.print_exc()
        return {"error": f"Production failed: {str(e)}"}