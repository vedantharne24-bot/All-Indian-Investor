import yfinance as yf

def test_fetch_stock(symbol):
    print(f"📡 Reaching out to Yahoo Finance for {symbol}...")
    
    # Create a Ticker object for the specific stock
    stock = yf.Ticker(symbol)
    
    # Fetch the last 1 day of historical data
    data = stock.history(period="1d")
    
    # Check if we got any data back
    if not data.empty:
        # Get the very last closing price
        current_price = data['Close'].iloc[-1]
        print(f"✅ Success! {symbol} current price is: ₹{current_price:.2f}\n")
    else:
        print(f"❌ Failed to fetch data for {symbol}. Check the symbol name!\n")

# This block runs when we execute the file directly
if __name__ == "__main__":
    # Note: .NS at the end stands for National Stock Exchange of India
    test_fetch_stock("RELIANCE.NS")
    test_fetch_stock("TATAPOWER.NS")