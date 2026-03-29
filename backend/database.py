from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
import os
from dotenv import load_dotenv
from pathlib import Path

# 1. Find the exact path to the main AIIndianInvestor folder
BASE_DIR = Path(__file__).resolve().parent.parent

# 2. Tell Python exactly where the .env file is
env_file = BASE_DIR / ".env"
load_dotenv(env_file)

# 3. Get the database URL
SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL")

# 4. A safety check to warn us instantly if it fails again
if SQLALCHEMY_DATABASE_URL is None:
    raise ValueError(f"🚨 ERROR: Python still cannot read the .env file at {env_file}")

# 5. Create the engine that talks to PostgreSQL
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# 6. Create a session maker
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# 7. Create a base class for our data tables
Base = declarative_base()