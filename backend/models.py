from sqlalchemy import Column, Integer, String, Float
from backend.database import Base

# Our background data pipeline table (from earlier)
class StockPrice(Base):
    __tablename__ = "stock_prices"
    id = Column(Integer, primary_key=True, index=True)
    symbol = Column(String, index=True)
    price = Column(Float)

# NEW: Our Virtual Portfolio table
class PortfolioItem(Base):
    __tablename__ = "portfolio"
    id = Column(Integer, primary_key=True, index=True)
    symbol = Column(String, index=True)
    purchase_price = Column(Float)
    shares = Column(Integer)