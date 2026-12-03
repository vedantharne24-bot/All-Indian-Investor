# 🚀 AI Indian Investor Pro: Multi-Agent Autonomous Quant Platform
**Submission for the ET GenAI Hackathon | Category: FinTech & Agentic AI**

Traditional institutional-grade quantitative research tools (like Bloomberg Terminals) cost thousands of dollars a month, locking retail investors out of data-driven wealth generation. 

**AI Indian Investor Pro** democratizes hedge-fund technology. It is not just a chatbot—it is a resilient, fully autonomous ecosystem of 8 specialized AI Agents that orchestrate complex workflows, from live algorithmic screening of the Nifty 200 to mathematical risk modeling and JSON-backed paper trading.

---

## 🏆 Built for Enterprise Resilience (Hackathon Highlights)
We engineered this platform to survive "contact with the real world," ensuring zero downtime during live market hours:
* **True Agentic AI:** 8 distinct AI agents seamlessly pass real-time market data to the Gemini 2.5 LLM to generate segmented, actionable intelligence.
* **Algorithmic Fallbacks (Zero "N/A" Errors):** When free data APIs (like Yahoo Finance) fail to provide fundamental data for Indian mid-caps, our backend dynamically falls back to raw price arrays, using `NumPy` and `Pandas` to calculate institutional metrics locally (e.g., Value-at-Risk, Annualized Volatility).
* **Graceful API Degradation:** Engineered to catch `429 Quota Exceeded` limits gracefully. If the AI node is overwhelmed, the UI displays a professional "Standby" message instead of crashing the terminal.
* **Persistent Trade Ledger:** Features a JSON-backed local database for paper trading, complete with automated Take Profit (+10%) and Stop Loss (-5%) tracking.

---

## 🤖 The 8 Autonomous AI Agents
Unlike standard wrappers that pass a single prompt to an LLM, this platform utilizes an orchestration of 8 highly specialized agents, each with a distinct role, context window, and output structure.

1. **The Opportunity Radar (Action Agent):** Analyzes real-time price action and momentum to generate a definitive BUY / HOLD / SELL signal alongside optimal entry pricing.
2. **Advanced Chart Intel (Technical Agent):** Ingests live OHLCV data and user-selected technical indicators (RSI, MACD, Bollinger Bands, EMAs) to identify chart patterns and write a custom strategy briefing.
3. **The Chief Analyst (Summary Agent):** Generates a comprehensive executive report, isolating specific bullish and bearish market structures into an overarching institutional verdict.
4. **The Risk Guardian (Quant Agent):** Bypasses spotty fundamental APIs by mathematically calculating 8 institutional risk metrics locally via `NumPy` (VaR 95%, Annualized Volatility, 52W Drawdown, Trend Distance). It then generates a plain-English hedging strategy for retail investors.
5. **Market Mood (Sentiment Agent):** Evaluates psychological market FOMO and parses recent news impact to generate a macro sentiment score.
6. **The Video Studio (Media Agent):** Synthesizes the asset's quantitative data into a dynamic 90-second TV-style financial broadcast, generating both the teleprompter script and rendering the MP4 video.
7. **Wealth Management AI (Macro Advisor Agent):** Acts as a holistic financial planner. It ingests the user's risk tolerance, income, time horizon, and life goals to output a bespoke, macro-level investment strategy.
8. **Global Chat Assistant (Conversational Agent):** A dedicated Chief Financial Officer that maintains conversation context, allowing users to ask bespoke questions about macroeconomics, sector rotations, or specific asset details.

---

## 📈 The Quantitative Engine

### 1. The Multi-Strategy Quant Scanner
* **Preset Institutional Models:** Loops through the Nifty 200 universe in real-time, executing historical backtests on 5 mathematical setups (Volatility Breakouts, MACD Golden Crosses, Oversold Bounces, etc.) and filtering for >50% historical win rates.
* **Custom Rule Builder:** Allows users to build custom programmatic equations (e.g., `RSI < 30 AND Close CROSSES_ABOVE EMA50`) and evaluates them against live market data instantly.

### 2. Institutional Paper Trading Engine
* Starts the user with ₹10,000,000 in virtual capital.
* Calculates exact Unrealized/Realized P&L using real-time API pricing.
* Maintains a permanent, persistent trade ledger across sessions using a local JSON database.

---

## 🛠️ Tech Stack
* **Backend:** Python, FastAPI, Pandas, NumPy, yfinance
* **Frontend:** React.js, Tailwind CSS, Recharts, Lightweight Charts
* **AI Engine:** Google Gemini 2.5 Flash API (`google-generativeai`)
* **Database:** Local JSON File System (Lightweight & Portable)

---

## ⚙️ Local Setup Instructions

### Prerequisites
* Python 3.10+
* Node.js & npm

### 1. Backend Setup
Open a terminal and navigate to the `backend` folder:
```bash
cd backend
python -m venv venv

# Activate Virtual Environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install Dependencies
pip install -r requirements.txt
```

### 2. Environment Variables & API Key (⚠️ CRITICAL FOR JUDGES)
Rename the `.env.example` file to `.env` in the root backend directory. Add the evaluation API key provided in our submission notes.

```env
GEMINI_API_KEY=your_key_here
```

> **🚨 Important Note Regarding API Quotas:**
> This platform runs on the Gemini Free Tier, which enforces a strict limit of **15 Requests Per Minute (RPM)**. Because our dashboard is highly data-dense, clicking through the 8 AI tabs rapidly or running the Nifty 200 Screener repeatedly may trigger a rate limit.
> 
> * **If you encounter a "Standby" or "API Rate Limit active" message in the UI:** This is our Graceful Degradation architecture protecting the application from crashing. Simply wait 30 seconds for the node to cool down, and the agents will resume processing automatically.
> * **If the quota issue persists:** Please replace the key in the `.env` file with the fresh, dedicated evaluation API key we have provided in our submission portal to ensure you have a full daily quota for testing.

### 3. Run the Servers

**Start the FastAPI Backend:**
```bash
# While inside the /backend folder with venv activated
uvicorn main:app --reload
# Runs on [http://127.0.0.1:8000](http://127.0.0.1:8000)
```

**Start the React Frontend:**
Open a *new* terminal window and navigate to the `frontend` folder:
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## 👨‍💻 Architecture Notes
* **`backend/agents/`**: Contains the modular, decoupled logic for all 8 AI workflows. 
* **`backend/portfolio_db.json`**: Auto-generated upon the first executed trade to permanently track the ledger.
* **Handling 404s**: The application is built to quietly bypass `404 Not Found` errors from `yfinance` (which occur frequently due to NSE corporate name changes) without halting the master screener loop.

Built with ❤️ for the ET GenAI Hackathon.
