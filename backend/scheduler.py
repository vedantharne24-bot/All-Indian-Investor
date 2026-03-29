import yfinance as yf
from apscheduler.schedulers.background import BackgroundScheduler
from backend.database import SessionLocal
from backend.models import StockPrice

def fetch_and_store_prices():
    print("\n⏳ [Scheduler] Fetching latest market data...")
    stocks_to_track = ["RELIANCE.NS", "TATAPOWER.NS", "INFY.NS"] 
    
    # Open a connection to our PostgreSQL database
    db = SessionLocal()
    
    try:
        for symbol in stocks_to_track:
            stock = yf.Ticker(symbol)
            data = stock.history(period="1d")
            
            if not data.empty:
                # Get the latest price
                current_price = float(data['Close'].iloc[-1])
                
                # Create a new row for our database table
                new_db_record = StockPrice(symbol=symbol, price=current_price)
                db.add(new_db_record)
                
                print(f"✅ Saved to Database -> {symbol}: ₹{current_price:.2f}")
        
        # Save all the new rows permanently
        db.commit()
    except Exception as e:
        print(f"❌ Error in data pipeline: {e}")
    finally:
        # Always close the database connection when done
        db.close()

def start_pipeline():
    scheduler = BackgroundScheduler()
    
    # For testing, we will make it run every 1 minute. 
    # Later we can change this to hours or days!
    scheduler.add_job(fetch_and_store_prices, 'interval', minutes=1)
    
    scheduler.start()
    print("⏰ Background Data Pipeline started! Fetching every 1 minute.")