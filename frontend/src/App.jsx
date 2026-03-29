import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Zap, Search, TrendingUp, Newspaper, Star, Bot, ShoppingCart, Briefcase, Compass, UserCircle, ShieldAlert, MessageSquare, Film, PlayCircle, SlidersHorizontal, LogOut, Lock, Mail, ChevronRight, RefreshCw, Menu, X, Sun, Moon, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import * as LightweightCharts from 'lightweight-charts';

// ==========================================
// 1. AUTHENTICATION PAGE
// ==========================================
const AuthPage = ({ onLogin, isDarkMode }) => {
  const [isLogin, setIsLogin] = useState(true);
  const handleSubmit = (e) => { e.preventDefault(); onLogin({ name: "Pro Investor", email: "investor@ai.com" }); };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${isDarkMode ? 'bg-slate-900' : 'bg-purple-50'}`}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-1/2 -left-1/2 w-full h-full rounded-full blur-3xl ${isDarkMode ? 'bg-gradient-to-br from-indigo-900/20 to-transparent' : 'bg-gradient-to-br from-purple-200/50 to-transparent'}`}></div>
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`p-10 rounded-3xl border shadow-xl w-full max-w-md relative z-10 transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
        <div className="flex justify-center mb-8"><div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-purple-100 text-purple-600'}`}><Zap size={32} /></div></div>
        <h2 className={`text-3xl font-extrabold text-center mb-2 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p className={`text-center mb-8 ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>{isLogin ? 'Enter your credentials to access the terminal.' : 'Join the next generation of AI investing.'}</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (<div><label className={`block text-sm font-bold mb-1 ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>Full Name</label><div className="relative"><UserCircle className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`} size={18}/><input type="text" required className={`w-full border rounded-xl py-3 pl-10 pr-4 focus:outline-none transition ${isDarkMode ? 'bg-slate-900 border-slate-600 text-white focus:border-indigo-500' : 'bg-purple-50/50 border-purple-200 text-purple-900 focus:border-purple-500 focus:bg-white'}`} placeholder="John Doe"/></div></div>)}
          <div><label className={`block text-sm font-bold mb-1 ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>Email Address</label><div className="relative"><Mail className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`} size={18}/><input type="email" required className={`w-full border rounded-xl py-3 pl-10 pr-4 focus:outline-none transition ${isDarkMode ? 'bg-slate-900 border-slate-600 text-white focus:border-indigo-500' : 'bg-purple-50/50 border-purple-200 text-purple-900 focus:border-purple-500 focus:bg-white'}`} placeholder="investor@domain.com"/></div></div>
          <div><label className={`block text-sm font-bold mb-1 ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>Password</label><div className="relative"><Lock className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`} size={18}/><input type="password" required className={`w-full border rounded-xl py-3 pl-10 pr-4 focus:outline-none transition ${isDarkMode ? 'bg-slate-900 border-slate-600 text-white focus:border-indigo-500' : 'bg-purple-50/50 border-purple-200 text-purple-900 focus:border-purple-500 focus:bg-white'}`} placeholder="••••••••"/></div></div>
          <button type="submit" className={`w-full text-white font-bold py-3.5 rounded-xl transition shadow-lg flex justify-center items-center gap-2 ${isDarkMode ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20' : 'bg-purple-600 hover:bg-purple-500 shadow-purple-500/30'}`}>{isLogin ? 'Access Terminal' : 'Initialize Account'} <ChevronRight size={18}/></button>
        </form>
        <div className="mt-6 text-center"><button onClick={() => setIsLogin(!isLogin)} className={`text-sm font-semibold transition ${isDarkMode ? 'text-slate-400 hover:text-white' : 'text-purple-500 hover:text-purple-700'}`}>{isLogin ? "Don't have an account? Register" : "Already have an account? Login"}</button></div>
      </motion.div>
    </div>
  );
};

// ==========================================
// 2. GLOBAL TOP NAVIGATION
// ==========================================
const TopNavigation = ({ user, onLogout, isDarkMode, toggleTheme }) => {
  const location = useLocation();
  const navItems = [
    { path: '/dashboard', label: 'Terminal', icon: <Activity size={18}/> }, 
    { path: '/screener', label: 'Quant Scanner', icon: <Search size={18}/> },
    { path: '/portfolio', label: 'Virtual Portfolio', icon: <Wallet size={18}/> }, 
    { path: '/advisor', label: 'AI Advisor', icon: <UserCircle size={18}/> },
    { path: '/chat', label: 'AI Chat', icon: <MessageSquare size={18}/> }
  ];
  return (
    <div className={`h-16 border-b flex items-center justify-between px-6 sticky top-0 z-50 shadow-sm transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-purple-100'}`}>
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="flex items-center gap-2"><div className={`p-1.5 rounded-lg text-white ${isDarkMode ? 'bg-indigo-600' : 'bg-purple-600'}`}><Zap size={20}/></div><span className={`text-xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>AI Investor <span className={`text-xs font-mono uppercase border px-1.5 py-0.5 rounded-md ml-1 ${isDarkMode ? 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' : 'text-purple-500 border-purple-200 bg-purple-50'}`}>Pro</span></span></Link>
        <nav className="hidden md:flex items-center gap-2">{navItems.map(item => (<Link key={item.path} to={item.path} className={`px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-bold transition ${location.pathname.includes(item.path) ? (isDarkMode ? 'bg-slate-800 text-indigo-400' : 'bg-purple-100 text-purple-700') : (isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800/50' : 'text-purple-500 hover:text-purple-700 hover:bg-purple-50')}`}>{item.icon} {item.label}</Link>))}</nav>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={toggleTheme} className={`p-2 rounded-xl transition ${isDarkMode ? 'text-yellow-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-purple-50'}`} title="Toggle Theme">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className={`hidden sm:flex items-center gap-3 border-r pr-4 ${isDarkMode ? 'border-slate-700' : 'border-purple-100'}`}><div className={`w-9 h-9 border rounded-full flex items-center justify-center font-bold ${isDarkMode ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-purple-100 border-purple-200 text-purple-700'}`}>{user?.name.charAt(0)}</div><div className="flex flex-col"><span className={`text-sm font-bold leading-tight ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>{user?.name}</span><span className={`text-[10px] font-bold uppercase tracking-wider ${isDarkMode ? 'text-indigo-400' : 'text-purple-500'}`}>Premium</span></div></div>
        <button onClick={onLogout} className={`transition p-2 rounded-xl ${isDarkMode ? 'text-slate-400 hover:text-red-400 hover:bg-slate-800' : 'text-purple-400 hover:text-red-500 hover:bg-red-50'}`} title="Logout"><LogOut size={20}/></button>
      </div>
    </div>
  );
};

// ==========================================
// 3. FULL PAGES (Chat, Screener, Portfolio, Advisor)
// ==========================================
const GlobalChatPage = ({ isDarkMode }) => {
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([{ sender: 'ai', text: 'Hello! I am your Chief Financial Analyst. I am ready to brief you on specific stocks, macroeconomic trends, or global asset strategies. How can I assist you today?' }]);
  const [chatLoading, setChatLoading] = useState(false);
  const endOfMessagesRef = useRef(null);

  useEffect(() => { endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatHistory]);

  const handleSendMessage = async (e) => {
    e.preventDefault(); 
    if (!chatInput.trim()) return;
    const userMsg = chatInput; setChatInput(''); 
    setChatHistory(prev => [...prev, { sender: 'user', text: userMsg }]); setChatLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/agent/chat', { message: userMsg, context: { symbol: 'Global Market', price: 'Macro View' }});
      setChatHistory(prev => [...prev, { sender: 'ai', text: res.data.reply }]);
    } catch (error) { setChatHistory(prev => [...prev, { sender: 'ai', text: '❌ Failed to connect to AI Expert.' }]); }
    setChatLoading(false);
  };

  return (
    <div className={`p-4 md:p-8 max-w-5xl mx-auto h-[calc(100vh-64px)] flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-slate-900' : 'bg-purple-50/30'}`}>
      <div className="mb-6">
        <h2 className={`text-3xl font-extrabold flex items-center gap-3 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><MessageSquare className={isDarkMode ? 'text-indigo-400' : 'text-purple-600'}/> Global Chat Assistant</h2>
        <p className={`mt-2 font-medium ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>Consult your AI Chief Investment Officer on any financial topic.</p>
      </div>
      <div className={`flex-1 rounded-3xl border shadow-sm relative flex flex-col overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
        <div className={`flex-1 overflow-y-auto p-6 space-y-6 ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
          {chatHistory.map((msg, index) => (
            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl p-5 text-sm font-medium leading-relaxed whitespace-pre-wrap shadow-md ${msg.sender === 'user' ? (isDarkMode ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-purple-600 text-white rounded-br-sm') : (isDarkMode ? 'bg-slate-900 border border-slate-700 text-slate-200 rounded-bl-sm' : 'bg-purple-50 border border-purple-100 text-purple-900 rounded-bl-sm')}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {chatLoading && <div className="flex justify-start"><div className={`max-w-[85%] rounded-2xl p-5 text-sm font-medium rounded-bl-sm flex gap-2 items-center ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}><div className="animate-bounce w-2 h-2 rounded-full bg-purple-500"></div><div className="animate-bounce w-2 h-2 rounded-full bg-purple-500 delay-75"></div><div className="animate-bounce w-2 h-2 rounded-full bg-purple-500 delay-150"></div></div></div>}
          <div ref={endOfMessagesRef} />
        </div>
        <form onSubmit={handleSendMessage} className={`p-4 border-t flex gap-3 transition-colors duration-300 ${isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-purple-100 bg-purple-50'}`}>
          <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Ask about any stock, sector, or strategy..." className={`flex-1 border rounded-xl px-5 font-medium focus:outline-none shadow-sm transition ${isDarkMode ? 'bg-slate-800 border-slate-600 text-white focus:border-indigo-500' : 'bg-white border-purple-200 text-purple-900 focus:border-purple-500'}`}/>
          <button type="submit" disabled={chatLoading} className={`text-white px-8 py-3.5 rounded-xl font-bold transition shadow-md ${isDarkMode ? 'bg-indigo-600 hover:bg-indigo-500' : 'bg-purple-600 hover:bg-purple-500'}`}>Send</button>
        </form>
      </div>
    </div>
  );
};

const ScreenerPage = ({ isDarkMode }) => {
  const [screenerData, setScreenerData] = useState(null);
  const [screenerLoading, setScreenerLoading] = useState(false);
  const [scanMode, setScanMode] = useState('preset'); 
  const [customRules, setCustomRules] = useState([{ indicator: 'RSI', operator: '<', value: '30' }]);

  const availableIndicators = ['Close', 'Volume', 'RSI', 'MACD', 'Signal', 'EMA20', 'EMA50', 'SMA200', 'Upper_BB', 'Lower_BB', '20d_High', '20d_Low'];
  const operators = [{ label: 'Greater Than (>)', val: '>' }, { label: 'Less Than (<)', val: '<' }, { label: 'Equals (==)', val: '==' }, { label: 'Crosses Above', val: 'CROSS_ABOVE' }, { label: 'Crosses Below', val: 'CROSS_BELOW' }];

  const handleRunScreener = async () => {
    setScreenerLoading(true);
    try {
      if (scanMode === 'preset') {
        const res = await axios.get(`http://127.0.0.1:8000/api/agent/screener`);
        setScreenerData(res.data);
      } else {
        const res = await axios.post(`http://127.0.0.1:8000/api/agent/screener/custom`, { rules: customRules });
        setScreenerData(res.data);
      }
    } catch (error) { setScreenerData({ error: "Failed to run scanner." }); }
    setScreenerLoading(false);
  };

  const addRule = () => setCustomRules([...customRules, { indicator: 'Close', operator: '>', value: 'EMA50' }]);
  const removeRule = (idx) => setCustomRules(customRules.filter((_, i) => i !== idx));
  const updateRule = (idx, field, val) => { const newRules = [...customRules]; newRules[idx][field] = val; setCustomRules(newRules); };

  const getStrategyColor = (pattern) => {
    if (pattern.includes("Custom")) return isDarkMode ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" : "bg-cyan-100 text-cyan-700 border-cyan-200";
    if (pattern.includes("Volatility")) return isDarkMode ? "bg-orange-500/20 text-orange-400 border-orange-500/30" : "bg-orange-100 text-orange-700 border-orange-200";
    if (pattern.includes("Oversold")) return isDarkMode ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : "bg-emerald-100 text-emerald-700 border-emerald-200";
    if (pattern.includes("MACD")) return isDarkMode ? "bg-blue-500/20 text-blue-400 border-blue-500/30" : "bg-blue-100 text-blue-700 border-blue-200";
    return isDarkMode ? "bg-indigo-500/20 text-indigo-400" : "bg-purple-100 text-purple-700";
  };

  return (
    <div className={`p-8 max-w-7xl mx-auto min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-900' : 'bg-purple-50/30'}`}>
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className={`text-3xl font-extrabold flex items-center gap-3 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><Search className={isDarkMode ? 'text-indigo-400' : 'text-purple-600'}/> Multi-Strategy Quant Radar</h2>
          <p className={`mt-2 font-medium ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>Build custom algorithms or use institutional presets.</p>
        </div>
        <div className={`flex p-1 rounded-xl border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-200'}`}>
          <button onClick={() => setScanMode('preset')} className={`px-6 py-2.5 rounded-lg text-sm font-bold transition ${scanMode === 'preset' ? (isDarkMode ? 'bg-indigo-600 text-white' : 'bg-purple-600 text-white') : (isDarkMode ? 'text-slate-400 hover:text-white' : 'text-purple-500 hover:bg-purple-50')}`}>Preset Models</button>
          <button onClick={() => setScanMode('custom')} className={`px-6 py-2.5 rounded-lg text-sm font-bold transition ${scanMode === 'custom' ? (isDarkMode ? 'bg-indigo-600 text-white' : 'bg-purple-600 text-white') : (isDarkMode ? 'text-slate-400 hover:text-white' : 'text-purple-500 hover:bg-purple-50')}`}>Custom Builder</button>
        </div>
      </div>

      {scanMode === 'custom' && (
        <div className={`mb-8 p-6 rounded-3xl border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
          <div className="flex justify-between items-center mb-4">
            <h4 className={`font-extrabold ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>Algorithmic Rule Builder</h4>
            <button onClick={addRule} className={`text-sm font-bold px-4 py-2 rounded-lg border transition ${isDarkMode ? 'border-indigo-500/50 text-indigo-400 hover:bg-indigo-500/10' : 'border-purple-200 text-purple-600 hover:bg-purple-50'}`}>+ Add Condition</button>
          </div>
          <div className="space-y-3">
            {customRules.map((rule, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row gap-3 p-4 rounded-xl border items-center ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50/50 border-purple-100'}`}>
                <span className={`font-bold text-sm ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`}>Rule {idx + 1}</span>
                <select value={rule.indicator} onChange={(e) => updateRule(idx, 'indicator', e.target.value)} className={`flex-1 p-2.5 rounded-lg border font-bold focus:outline-none ${isDarkMode ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-purple-200 text-purple-900'}`}>
                  {availableIndicators.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                </select>
                <select value={rule.operator} onChange={(e) => updateRule(idx, 'operator', e.target.value)} className={`flex-1 p-2.5 rounded-lg border font-bold focus:outline-none ${isDarkMode ? 'bg-slate-800 border-slate-600 text-indigo-400' : 'bg-white border-purple-200 text-purple-600'}`}>
                  {operators.map(op => <option key={op.val} value={op.val}>{op.label}</option>)}
                </select>
                <input type="text" value={rule.value} onChange={(e) => updateRule(idx, 'value', e.target.value)} placeholder="Number or Indicator (e.g., EMA50)" className={`flex-1 p-2.5 rounded-lg border font-bold focus:outline-none ${isDarkMode ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-purple-200 text-purple-900'}`} />
                {customRules.length > 1 && (
                  <button onClick={() => removeRule(idx)} className={`p-2.5 rounded-lg transition ${isDarkMode ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20' : 'bg-red-50 text-red-500 hover:bg-red-100'}`}><X size={18}/></button>
                )}
              </div>
            ))}
          </div>
          <button onClick={handleRunScreener} disabled={screenerLoading} className={`mt-6 w-full text-white font-bold py-3.5 rounded-xl transition flex justify-center items-center gap-2 shadow-lg ${isDarkMode ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20' : 'bg-purple-600 hover:bg-purple-500 shadow-purple-500/20'}`}>
            {screenerLoading ? <RefreshCw className="animate-spin" size={20}/> : <Zap size={20}/>}
            {screenerLoading ? 'Running Custom Backtest...' : 'Execute Custom Scan'}
          </button>
        </div>
      )}

      {scanMode === 'preset' && (
         <div className="mb-8 flex justify-end">
            <button onClick={handleRunScreener} disabled={screenerLoading} className={`text-white font-bold py-3 px-6 rounded-xl transition flex items-center justify-center gap-2 shadow-lg ${isDarkMode ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20' : 'bg-purple-600 hover:bg-purple-500 shadow-purple-500/20'}`}>
              {screenerLoading ? <RefreshCw className="animate-spin" size={20}/> : <Activity size={20}/>}
              {screenerLoading ? 'Running Algorithms...' : 'Initiate Preset Market Scan'}
            </button>
         </div>
      )}

      <div className={`p-8 rounded-3xl border shadow-sm relative min-h-[400px] transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
        {screenerLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className={`animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 mb-6 ${isDarkMode ? 'border-indigo-500' : 'border-purple-500'}`}></div>
            <p className={`font-bold text-lg animate-pulse ${isDarkMode ? 'text-indigo-400' : 'text-purple-600'}`}>Crunching historical data points...</p>
          </div>
        ) : screenerData && screenerData.opportunities ? (
          <div>
            <div className={`flex justify-between items-center mb-6 border-b pb-4 ${isDarkMode ? 'border-slate-700' : 'border-purple-100'}`}>
              <span className={`font-semibold text-sm ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>Assets Scanned: {screenerData.scanned_count}</span>
              <span className={`text-sm font-bold px-4 py-1.5 rounded-full ${isDarkMode ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700'}`}>{screenerData.opportunities.length} Setups Found</span>
            </div>
            {screenerData.opportunities.length === 0 ? (
              <div className={`text-center py-16 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}>
                <p className={`font-medium ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>No matches found for this criteria.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {screenerData.opportunities.map((opp, idx) => (
                  <div key={idx} className={`rounded-2xl border p-6 flex flex-col md:flex-row gap-6 transition shadow-sm hover:shadow-md ${isDarkMode ? 'bg-slate-900 border-slate-700 hover:border-indigo-500' : 'bg-white border-purple-100 hover:border-purple-300'}`}>
                    <div className={`md:w-1/3 border-b md:border-b-0 md:border-r pb-4 md:pb-0 pr-0 md:pr-6 ${isDarkMode ? 'border-slate-700' : 'border-purple-100'}`}>
                      <h4 className={`text-2xl font-extrabold mb-2 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>{opp.symbol}</h4>
                      <span className={`inline-block border text-xs font-bold px-3 py-1.5 rounded-lg mb-4 ${getStrategyColor(opp.pattern)}`}>{opp.pattern}</span>
                      <div className="flex justify-between text-sm font-medium">
                        <span className={isDarkMode ? 'text-slate-400' : 'text-purple-500'}>Trigger Price:</span>
                        <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>₹{opp.current_price}</span>
                      </div>
                    </div>
                    <div className={`md:w-1/3 border-b md:border-b-0 md:border-r pb-4 md:pb-0 pr-0 md:pr-6 flex flex-col justify-center ${isDarkMode ? 'border-slate-700' : 'border-purple-100'}`}>
                      <p className={`text-[10px] uppercase font-extrabold tracking-wider mb-2 ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`}>Historical Backtest (2Y)</p>
                      <div className="flex items-end gap-3 mb-2">
                        <span className="text-4xl font-black text-green-500">{opp.win_rate}%</span>
                        <span className={`font-bold text-sm mb-1 ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>Win Rate</span>
                      </div>
                      <div className={`flex justify-between text-xs font-bold mt-2 ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>
                        <span>Occurrences: <span className={isDarkMode ? 'text-white' : 'text-purple-900'}>{opp.total_historical_trades}</span></span>
                        <span>Avg Return: <span className={opp.avg_5d_return > 0 ? "text-green-500" : "text-red-500"}>{opp.avg_5d_return}%</span></span>
                      </div>
                      <div className={`w-full h-2.5 rounded-full mt-3 overflow-hidden border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-purple-50 border-purple-100'}`}>
                        <div className="bg-green-400 h-full rounded-full transition-all duration-1000" style={{ width: `${opp.win_rate}%` }}></div>
                      </div>
                    </div>
                    <div className="md:w-1/3 flex flex-col justify-center">
                      <p className={`text-[10px] uppercase font-extrabold tracking-wider mb-2 flex items-center gap-1 ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`}><Bot size={14}/> Strategy Briefing</p>
                      <p className={`text-sm font-medium leading-relaxed p-4 rounded-xl border ${isDarkMode ? 'text-slate-300 bg-slate-800 border-slate-700' : 'text-purple-700 bg-purple-50 border-purple-100'}`}>"{opp.ai_explanation}"</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className={`text-center py-20 ${isDarkMode ? 'text-slate-500' : 'text-purple-300'}`}>
            <Search size={64} className="mx-auto mb-4 opacity-50"/>
            <p className={`text-xl font-bold ${isDarkMode ? 'text-indigo-400' : 'text-purple-400'}`}>Radar is offline.</p>
            <p className="text-sm mt-2 font-medium">{screenerData?.error || "Build a custom rule or initiate a preset scan."}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const PortfolioPage = ({ isDarkMode }) => {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tradeMessage, setTradeMessage] = useState({ text: '', type: '' });

  const fetchPortfolio = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/portfolio');
      setPortfolioData(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchPortfolio(); }, []);

  const handleSell = async (symbol, shares, price) => {
    try {
      await axios.post('http://127.0.0.1:8000/api/portfolio/sell', { symbol, shares: Number(shares), price });
      setTradeMessage({ text: `✅ Successfully sold ${shares} shares of ${symbol}`, type: 'success' });
      fetchPortfolio();
    } catch (e) { 
      setTradeMessage({ text: '❌ Failed to process sale.', type: 'error' });
    }
    setTimeout(() => setTradeMessage({ text: '', type: '' }), 4000);
  };

  return (
    <div className={`p-8 max-w-7xl mx-auto min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-900' : 'bg-purple-50/30'}`}>
      <div className="mb-8">
        <h2 className={`text-3xl font-extrabold flex items-center gap-3 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><Wallet className={isDarkMode ? 'text-indigo-400' : 'text-purple-600'} size={32}/> Paper Trading Portfolio</h2>
        <p className={`mt-2 font-medium ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>Permanent ledger. Data is saved locally across sessions.</p>
      </div>

      {tradeMessage.text && (
        <div className={`mb-6 p-4 rounded-xl font-bold border flex items-center gap-2 ${tradeMessage.type === 'success' ? (isDarkMode ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-green-100 text-green-700 border-green-200') : (isDarkMode ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-red-100 text-red-700 border-red-200')}`}>
          {tradeMessage.text}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className={`animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 mb-4 ${isDarkMode ? 'border-indigo-500' : 'border-purple-600'}`}></div>
          <p className={`font-bold ${isDarkMode ? 'text-indigo-400' : 'text-purple-600'}`}>Fetching live portfolio valuations...</p>
        </div>
      ) : portfolioData ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className={`p-6 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
              <p className={`text-[10px] uppercase font-extrabold tracking-wider mb-2 ${isDarkMode ? 'text-slate-400' : 'text-purple-400'}`}>Total Net Worth</p>
              <p className={`text-3xl font-black font-mono ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>₹{portfolioData.account.net_worth.toLocaleString()}</p>
            </div>
            <div className={`p-6 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
              <p className={`text-[10px] uppercase font-extrabold tracking-wider mb-2 ${isDarkMode ? 'text-slate-400' : 'text-purple-400'}`}>Available Cash</p>
              <p className={`text-3xl font-black font-mono ${isDarkMode ? 'text-indigo-400' : 'text-purple-600'}`}>₹{portfolioData.account.cash.toLocaleString()}</p>
            </div>
            <div className={`p-6 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
              <p className={`text-[10px] uppercase font-extrabold tracking-wider mb-2 ${isDarkMode ? 'text-slate-400' : 'text-purple-400'}`}>Unrealized P&L</p>
              <div className="flex items-center gap-2">
                <p className={`text-3xl font-black font-mono ${portfolioData.account.total_unrealized_pl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {portfolioData.account.total_unrealized_pl >= 0 ? '+' : ''}₹{portfolioData.account.total_unrealized_pl.toLocaleString()}
                </p>
              </div>
            </div>
            <div className={`p-6 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
              <p className={`text-[10px] uppercase font-extrabold tracking-wider mb-2 ${isDarkMode ? 'text-slate-400' : 'text-purple-400'}`}>Realized P&L</p>
              <p className={`text-3xl font-black font-mono ${portfolioData.account.realized_pl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {portfolioData.account.realized_pl >= 0 ? '+' : ''}₹{portfolioData.account.realized_pl.toLocaleString()}
              </p>
            </div>
          </div>

          <div className={`p-8 rounded-3xl border shadow-sm overflow-hidden mb-8 transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
            <h3 className={`text-xl font-extrabold mb-6 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>Active Positions & Exit Strategy</h3>
            {portfolioData.holdings.length === 0 ? (
              <div className={`text-center py-16 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-700 text-slate-500' : 'bg-purple-50 border-purple-100 text-purple-400'}`}>
                <ShoppingCart size={48} className="mx-auto mb-4 opacity-50"/>
                <p className="text-lg font-bold">Your portfolio is empty.</p>
                <Link to="/dashboard" className={`font-bold hover:underline mt-2 inline-block ${isDarkMode ? 'text-indigo-400' : 'text-purple-600'}`}>Head to the Terminal to execute trades</Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className={`text-xs uppercase font-extrabold tracking-wider border-b ${isDarkMode ? 'text-slate-400 border-slate-700' : 'text-purple-400 border-purple-100'}`}>
                      <th className="py-4 px-4">Asset</th>
                      <th className="py-4 px-4">Shares</th>
                      <th className="py-4 px-4">Avg Price</th>
                      <th className="py-4 px-4">LTP</th>
                      <th className="py-4 px-4">Suggested Exits (Tgt / SL)</th>
                      <th className="py-4 px-4">Unrealized P&L</th>
                      <th className="py-4 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolioData.holdings.map((pos, i) => (
                      <tr key={i} className={`border-b transition hover:bg-opacity-50 ${isDarkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-purple-50 hover:bg-purple-50'}`}>
                        <td className={`py-4 px-4 font-black ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>{pos.symbol}</td>
                        <td className={`py-4 px-4 font-bold ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>{pos.shares}</td>
                        <td className={`py-4 px-4 font-mono text-sm ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>₹{pos.avg_price}</td>
                        <td className={`py-4 px-4 font-mono font-bold text-sm ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>₹{pos.current_price}</td>
                        <td className="py-4 px-4 text-sm font-bold">
                           <span className="text-green-500">₹{pos.target_price}</span> <span className={isDarkMode ? "text-slate-600" : "text-purple-300"}>/</span> <span className="text-red-500">₹{pos.stop_loss}</span>
                        </td>
                        <td className="py-4 px-4">
                          <div className={`font-mono font-bold flex items-center gap-1 ${pos.unrealized_pl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {pos.unrealized_pl >= 0 ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}
                            ₹{Math.abs(pos.unrealized_pl).toLocaleString()} 
                            <span className="text-xs ml-1 bg-opacity-20 px-1.5 py-0.5 rounded">({pos.unrealized_pct}%)</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right flex justify-end gap-2">
                          <button onClick={() => handleSell(pos.symbol, pos.shares, pos.current_price)} className={`px-4 py-2 rounded-lg font-bold text-xs transition border ${isDarkMode ? 'bg-slate-900 border-slate-600 text-slate-300 hover:bg-red-500/20 hover:text-red-400 hover:border-red-500/30' : 'bg-white border-purple-200 text-purple-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200'}`}>
                            Close Position
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* TRADE LEDGER */}
          <div className={`p-8 rounded-3xl border shadow-sm overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
            <h3 className={`text-xl font-extrabold mb-6 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><Briefcase size={24} className={isDarkMode ? 'text-indigo-400' : 'text-purple-600'}/> Trade Ledger & History</h3>
            {portfolioData.history.length === 0 ? (
               <p className={`text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>No trades have been executed yet.</p>
            ) : (
              <div className="max-h-64 overflow-y-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className={`text-xs uppercase font-extrabold tracking-wider border-b sticky top-0 ${isDarkMode ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-white text-purple-400 border-purple-100'}`}>
                      <th className="py-3 px-4">Date & Time</th>
                      <th className="py-3 px-4">Action</th>
                      <th className="py-3 px-4">Asset</th>
                      <th className="py-3 px-4">Shares @ Price</th>
                      <th className="py-3 px-4">Total Value</th>
                      <th className="py-3 px-4 text-right">Realized P&L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolioData.history.map((trade, i) => (
                      <tr key={i} className={`border-b transition hover:bg-opacity-50 ${isDarkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-purple-50 hover:bg-purple-50'}`}>
                        <td className={`py-3 px-4 font-medium ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>{trade.date}</td>
                        <td className={`py-3 px-4 font-black ${trade.action === 'BUY' ? 'text-blue-500' : 'text-fuchsia-500'}`}>{trade.action}</td>
                        <td className={`py-3 px-4 font-bold ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>{trade.symbol}</td>
                        <td className={`py-3 px-4 font-mono ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>{trade.shares} @ ₹{trade.price}</td>
                        <td className={`py-3 px-4 font-mono ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>₹{trade.total.toLocaleString()}</td>
                        <td className={`py-3 px-4 text-right font-mono font-bold ${trade.realized_pl ? (trade.realized_pl > 0 ? 'text-green-500' : 'text-red-500') : (isDarkMode ? 'text-slate-600' : 'text-purple-200')}`}>
                          {trade.realized_pl ? (trade.realized_pl > 0 ? `+₹${trade.realized_pl}` : `-₹${Math.abs(trade.realized_pl)}`) : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      ) : null}
    </div>
  );
};

const AdvisorPage = ({ isDarkMode }) => {
  const [advRisk, setAdvRisk] = useState('Medium'); const [advIncome, setAdvIncome] = useState(''); const [advHorizon, setAdvHorizon] = useState('Long Term (5+ Years)'); const [advGoals, setAdvGoals] = useState(''); const [advisorPlan, setAdvisorPlan] = useState(null); const [advisorLoading, setAdvisorLoading] = useState(false);
  const handleGeneratePlan = async (e) => { e.preventDefault(); setAdvisorLoading(true); try { const res = await axios.post('http://127.0.0.1:8000/api/agent/advisor', { risk: advRisk, income: advIncome, horizon: advHorizon, goals: advGoals }); setAdvisorPlan(res.data.plan); } catch (error) { setAdvisorPlan("❌ Failed to connect to AI Advisor."); } setAdvisorLoading(false); };
  return (
    <div className={`p-8 max-w-7xl mx-auto min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-900' : 'bg-purple-50/30'}`}>
      <div className="mb-8"><h2 className={`text-3xl font-extrabold flex items-center gap-3 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><UserCircle className={isDarkMode ? 'text-pink-400' : 'text-purple-600'}/> Wealth Management AI</h2><p className={`font-medium mt-2 ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>Your dedicated, macro-level financial planner.</p></div>
      <div className={`p-8 rounded-3xl border shadow-sm transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}><div className="grid grid-cols-1 lg:grid-cols-2 gap-10"><form onSubmit={handleGeneratePlan} className={`p-8 rounded-2xl border space-y-6 ${isDarkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-purple-50/50 border-purple-100'}`}><div><label className={`block text-sm font-bold mb-2 ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>Risk Tolerance</label><select value={advRisk} onChange={e => setAdvRisk(e.target.value)} className={`w-full border rounded-xl px-4 py-3.5 font-medium focus:outline-none transition ${isDarkMode ? 'bg-slate-800 border-slate-600 text-white focus:border-pink-500' : 'bg-white border-purple-200 text-purple-900 focus:border-purple-500'}`}><option>Low (Preserve Capital)</option><option>Medium (Balanced Growth)</option><option>High (Aggressive Growth)</option></select></div><div><label className={`block text-sm font-bold mb-2 ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>Current Income Level</label><input type="text" placeholder="e.g., ₹12 LPA or $50k/year" value={advIncome} onChange={e => setAdvIncome(e.target.value)} className={`w-full border rounded-xl px-4 py-3.5 font-medium focus:outline-none transition ${isDarkMode ? 'bg-slate-800 border-slate-600 text-white focus:border-pink-500' : 'bg-white border-purple-200 text-purple-900 focus:border-purple-500'}`} required/></div><div><label className={`block text-sm font-bold mb-2 ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>Investment Horizon</label><select value={advHorizon} onChange={e => setAdvHorizon(e.target.value)} className={`w-full border rounded-xl px-4 py-3.5 font-medium focus:outline-none transition ${isDarkMode ? 'bg-slate-800 border-slate-600 text-white focus:border-pink-500' : 'bg-white border-purple-200 text-purple-900 focus:border-purple-500'}`}><option>Short Term (1-3 Years)</option><option>Medium Term (3-5 Years)</option><option>Long Term (5+ Years)</option></select></div><div><label className={`block text-sm font-bold mb-2 ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>Financial Goals</label><textarea placeholder="e.g., Buying a house..." value={advGoals} onChange={e => setAdvGoals(e.target.value)} className={`w-full border rounded-xl px-4 py-3.5 font-medium focus:outline-none h-28 resize-none transition ${isDarkMode ? 'bg-slate-800 border-slate-600 text-white focus:border-pink-500' : 'bg-white border-purple-200 text-purple-900 focus:border-purple-500'}`} required></textarea></div><button type="submit" disabled={advisorLoading} className={`w-full text-white font-bold py-4 rounded-xl transition flex justify-center items-center gap-2 shadow-lg ${isDarkMode ? 'bg-pink-600 hover:bg-pink-500 disabled:bg-slate-700 shadow-pink-500/20' : 'bg-purple-600 hover:bg-purple-500 disabled:bg-purple-300 shadow-purple-500/20'}`}>{advisorLoading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <><Bot size={20}/> Generate Executive Wealth Plan</>}</button></form><div className={`p-8 rounded-2xl border min-h-[500px] ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}>{advisorLoading ? (<div className={`h-full flex flex-col items-center justify-center ${isDarkMode ? 'text-pink-400' : 'text-purple-600'}`}><div className={`animate-spin rounded-full h-12 w-12 border-b-4 mb-4 ${isDarkMode ? 'border-pink-500' : 'border-purple-500'}`}></div><p className="animate-pulse font-bold text-lg">Running Macro Analysis...</p></div>) : advisorPlan ? (<div className={`font-medium text-sm leading-relaxed whitespace-pre-line ${isDarkMode ? 'text-slate-300' : 'text-purple-800'}`}>{advisorPlan}</div>) : (<div className={`h-full flex flex-col items-center justify-center text-center ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`}><UserCircle size={72} className="mb-6 opacity-40"/><p className={`text-xl font-bold ${isDarkMode ? 'text-pink-400' : 'text-purple-500'}`}>AI Planner is offline.</p><p className="text-sm mt-2 font-medium">Submit your profile to generate a holistic strategy.</p></div>)}</div></div></div>
    </div>
  );
};

// ==========================================
// 4. ASSET DASHBOARD & PATTERN COMPONENT
// ==========================================
const PatternTab = ({ patternData, loading, interval, setInterval, activeIndicators, toggleIndicator, onApply, isDarkMode }) => {
  const chartContainerRef = useRef(null);

  useEffect(() => {
    if (!chartContainerRef.current || !patternData || patternData.error || !patternData.ohlc) return;
    const cleanData = patternData.ohlc.filter(d => d.time && d.open && d.high && d.low && d.close).filter((value, index, self) => index === self.findIndex((t) => t.time === value.time)).sort((a, b) => new Date(a.time) - new Date(b.time));
    
    const chart = LightweightCharts.createChart(chartContainerRef.current, { 
      autoSize: true, 
      layout: { 
        background: { type: 'solid', color: isDarkMode ? '#0f172a' : '#ffffff' }, 
        textColor: isDarkMode ? '#cbd5e1' : '#581c87' 
      }, 
      grid: { 
        vertLines: { color: isDarkMode ? '#1e293b' : '#f3e8ff' }, 
        horzLines: { color: isDarkMode ? '#1e293b' : '#f3e8ff' } 
      }, 
      timeScale: { timeVisible: true, borderColor: isDarkMode ? '#334155' : '#e9d5ff' }, 
      crosshair: { mode: LightweightCharts.CrosshairMode.Normal }
    });
    
    const candlestickSeries = chart.addCandlestickSeries({ upColor: '#22c55e', downColor: '#ef4444', borderVisible: false, wickUpColor: '#22c55e', wickDownColor: '#ef4444' });
    candlestickSeries.setData(cleanData);

    const overlayStyles = { 'EMA20': { color: '#3b82f6', lineWidth: 2 }, 'SMA50': { color: '#f97316', lineWidth: 2 }, 'SMA200': { color: '#ef4444', lineWidth: 2 }, 'BBM': { color: '#a855f7', lineWidth: 2 }, 'BBU': { color: '#a855f7', lineWidth: 1, lineStyle: LightweightCharts.LineStyle.Dashed }, 'BBL': { color: '#a855f7', lineWidth: 1, lineStyle: LightweightCharts.LineStyle.Dashed } };
    if (patternData.indicator_lines) {
      Object.entries(patternData.indicator_lines).forEach(([key, data]) => {
        if (overlayStyles[key] && data.length > 0) {
          const series = chart.addLineSeries({ color: overlayStyles[key].color, lineWidth: overlayStyles[key].lineWidth, lineStyle: overlayStyles[key].lineStyle || LightweightCharts.LineStyle.Solid, lastValueVisible: false, crosshairMarkerVisible: false });
          series.setData(data);
        }
      });
    }
    chart.timeScale().fitContent();
    return () => chart.remove();
  }, [patternData, isDarkMode]);

  const allIndicators = ['EMA20', 'SMA50', 'SMA200', 'BB', 'RSI', 'MACD'];

  return (
    <div className={`p-8 rounded-3xl border shadow-sm relative flex flex-col gap-6 transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
      <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-4">
        <h3 className={`text-2xl font-extrabold flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><Compass className={isDarkMode ? 'text-indigo-400' : 'text-purple-600'} size={28}/> Advanced Chart Intel</h3>
        <div className={`flex flex-wrap items-center gap-4 p-2 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}>
          <div className="flex items-center gap-2 px-2">
            <SlidersHorizontal size={16} className={isDarkMode ? 'text-slate-500' : 'text-purple-400'}/>
            {allIndicators.map(ind => (<button key={ind} onClick={() => toggleIndicator(ind)} className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${activeIndicators.includes(ind) ? (isDarkMode ? 'bg-indigo-600 text-white' : 'bg-purple-600 text-white shadow-md') : (isDarkMode ? 'bg-slate-800 text-slate-400 border border-slate-700' : 'bg-white text-purple-600 border border-purple-200 hover:bg-purple-100')}`}>{ind}</button>))}
          </div>
          <div className={`h-6 w-px mx-1 hidden md:block ${isDarkMode ? 'bg-slate-700' : 'bg-purple-200'}`}></div>
          <div className={`flex rounded-xl p-1 border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
            {[{ label: '1D', value: '1d' }, { label: '1W', value: '1wk' }, { label: '1M', value: '1mo' }].map(tf => (<button key={tf.value} onClick={() => setInterval(tf.value)} className={`px-4 py-1.5 text-sm font-bold rounded-lg transition ${interval === tf.value ? (isDarkMode ? 'bg-indigo-600 text-white' : 'bg-purple-100 text-purple-700') : (isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-700' : 'text-purple-500 hover:text-purple-700 hover:bg-purple-50')}`}>{tf.label}</button>))}
          </div>
          <button onClick={onApply} disabled={loading} className={`text-white px-5 py-2 rounded-xl text-sm font-bold shadow-md transition flex items-center gap-2 ml-auto ${isDarkMode ? 'bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700' : 'bg-purple-600 hover:bg-purple-500 disabled:bg-purple-300'}`}>
            {loading ? <RefreshCw size={16} className="animate-spin"/> : <Zap size={16}/>} Apply Strategy
          </button>
        </div>
      </div>

      {loading ? <div className="animate-pulse space-y-4"><div className={`h-[400px] rounded-2xl w-full ${isDarkMode ? 'bg-slate-700' : 'bg-purple-100'}`}></div></div> : patternData && !patternData.error ? (
        <><div ref={chartContainerRef} className={`w-full h-[400px] rounded-2xl overflow-hidden border shadow-inner ${isDarkMode ? 'border-slate-700' : 'border-purple-200'}`}></div><motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6"><div className="lg:col-span-1 space-y-4"><div className={`p-5 rounded-2xl border flex justify-between items-center ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}><p className={`uppercase tracking-wider text-xs font-extrabold ${isDarkMode ? 'text-slate-400' : 'text-purple-500'}`}>AI Verdict</p><p className={`text-sm font-black px-4 py-1.5 rounded-lg ${patternData.recommended_action.includes("BUY") ? (isDarkMode ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700') : patternData.recommended_action.includes("SELL") ? (isDarkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-700') : (isDarkMode ? 'bg-yellow-500/20 text-yellow-400' : 'bg-yellow-100 text-yellow-700')}`}>{patternData.recommended_action}</p></div><div className="grid grid-cols-2 gap-4">{patternData.metrics && Object.entries(patternData.metrics).map(([key, value]) => (<div key={key} className={`p-4 rounded-2xl border shadow-sm flex flex-col justify-center ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-purple-100'}`}><p className={`uppercase tracking-wider text-[10px] mb-1 font-extrabold ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`}>{key}</p><p className={`text-sm font-black truncate ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>{value}</p></div>))}{(!patternData.metrics || Object.keys(patternData.metrics).length === 0) && (<p className={`text-xs col-span-2 text-center py-4 font-medium ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`}>Select an indicator above to view metrics.</p>)}</div></div><div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}><h4 className={`font-extrabold mb-3 flex items-center gap-2 ${isDarkMode ? 'text-indigo-400' : 'text-purple-700'}`}><Bot size={18}/> Custom Strategy Analysis</h4><p className={`text-sm font-medium leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-purple-800'}`}>{patternData.explanation}</p><div className={`mt-4 pt-4 border-t ${isDarkMode ? 'border-slate-700' : 'border-purple-200'}`}><p className={`text-[10px] uppercase font-extrabold tracking-wider mb-2 ${isDarkMode ? 'text-slate-500' : 'text-purple-500'}`}>Generated Signals</p><p className={`text-xs font-mono font-bold ${isDarkMode ? 'text-indigo-300' : 'text-purple-600'}`}>{patternData.pattern}</p></div></div></motion.div></>
      ) : <div className={`mt-8 text-center border p-6 rounded-2xl ${isDarkMode ? 'bg-red-500/10 border-red-500/20' : 'bg-red-50 border-red-100'}`}><ShieldAlert className="text-red-400 mx-auto mb-2" size={32}/><p className={isDarkMode ? 'text-red-400 font-bold' : 'text-red-600 font-bold'}>{patternData?.error || "Select strategy indicators above and click Apply Strategy to load data."}</p></div>}
    </div>
  );
};

const StockDashboard = ({ isDarkMode }) => {
  const [activeTab, setActiveTab] = useState('opportunity'); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); 
  const [agentData, setAgentData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [sentimentData, setSentimentData] = useState(null);
  const [summaryData, setSummaryData] = useState(null);
  const [patternData, setPatternData] = useState(null);
  const [riskData, setRiskData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState('RELIANCE.NS');
  const [currentSymbol, setCurrentSymbol] = useState('RELIANCE.NS');
  const [watchlist, setWatchlist] = useState(['RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'HAL.NS']);
  const [patternInterval, setPatternInterval] = useState('1d');
  const [activeIndicators, setActiveIndicators] = useState(['EMA20', 'RSI']); 
  const [sharesToBuy, setSharesToBuy] = useState(1);
  const [tradeMessage, setTradeMessage] = useState({ text: '', type: '' });
  const [videoData, setVideoData] = useState(null);
  const [videoLoading, setVideoLoading] = useState(false);

  const handleToggleIndicator = (ind) => {
    setActiveIndicators(prev => {
      if (Array.isArray(prev)) { return prev.includes(ind) ? prev.filter(i => i !== ind) : [...prev, ind]; }
      return [ind];
    });
  };

  const fetchPatternData = async () => {
    setLoading(true);
    try {
      const inds = activeIndicators.length > 0 ? activeIndicators.join(',') : 'NONE';
      const res = await axios.get(`http://127.0.0.1:8000/api/agent/pattern/${currentSymbol}?interval=${patternInterval}&indicators=${inds}`);
      setPatternData(res.data);
    } catch (error) { setPatternData({ error: "Backend Connection Error." }); }
    setLoading(false);
  };

  useEffect(() => {
    const loadTabData = async () => {
      setLoading(true);
      try {
        if (activeTab === 'opportunity' && (!agentData || agentData.stock !== currentSymbol)) {
          const [agentRes, chartRes] = await Promise.all([
            axios.get(`http://127.0.0.1:8000/api/agent/opportunity/${currentSymbol}`).catch(() => ({ data: { error: "Failed to connect." } })),
            axios.get(`http://127.0.0.1:8000/api/chart/${currentSymbol}`).catch(() => ({ data: [] }))
          ]);
          setAgentData(agentRes.data); setChartData(chartRes.data);
        } else if (activeTab === 'pattern' && (!patternData || patternData.stock !== currentSymbol)) {
          fetchPatternData();
        } else if (activeTab === 'analyst' && (!summaryData || summaryData.stock !== currentSymbol)) {
          const res = await axios.get(`http://127.0.0.1:8000/api/agent/summary/${currentSymbol}`).catch(e => ({ data: { error: "Failed to connect." } })); 
          setSummaryData(res.data);
        } else if (activeTab === 'risk' && (!riskData || riskData.symbol !== currentSymbol)) {
          const res = await axios.get(`http://127.0.0.1:8000/api/agent/risk/${currentSymbol}`).catch(e => ({ data: { error: "Failed to connect." } })); 
          setRiskData(res.data);
        } else if (activeTab === 'sentiment' && (!sentimentData || sentimentData.stock !== currentSymbol)) {
          const res = await axios.get(`http://127.0.0.1:8000/api/agent/sentiment/${currentSymbol}`).catch(e => ({ data: { error: "Failed to connect." } })); 
          setSentimentData(res.data);
        }
      } catch (error) { console.error(error); }
      setLoading(false);
    };
    loadTabData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, currentSymbol]); 

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim() !== '') {
      const cleanSymbol = searchInput.toUpperCase();
      if (cleanSymbol !== currentSymbol) {
        setAgentData(null); setChartData([]); setSentimentData(null); setSummaryData(null); setPatternData(null); setRiskData(null); setVideoData(null);
        setCurrentSymbol(cleanSymbol); setPatternInterval('1d');
      }
    }
  };

  const handleBuyStock = async () => {
    if (!agentData) return;
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/portfolio/buy', { symbol: agentData.stock, price: agentData.current_price, shares: Number(sharesToBuy) });
      if (res.data.error) {
        setTradeMessage({ text: res.data.error, type: 'error' });
      } else {
        setTradeMessage({ text: `✅ Purchased ${sharesToBuy} shares of ${agentData.stock}`, type: 'success' });
      }
      setTimeout(() => setTradeMessage({ text: '', type: '' }), 4000);
    } catch (error) { 
      setTradeMessage({ text: '❌ Trade execution failed.', type: 'error' });
      setTimeout(() => setTradeMessage({ text: '', type: '' }), 4000);
    }
  };

  const handleGenerateVideo = async () => {
    setVideoLoading(true);
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/agent/video/${currentSymbol}`);
      if (res.data && res.data.video_url) res.data.video_url = `${res.data.video_url}?t=${new Date().getTime()}`;
      setVideoData(res.data);
    } catch (error) { setVideoData({ error: "Failed to generate video." }); }
    setVideoLoading(false);
  };

  return (
    <div className={`flex h-[calc(100vh-64px)] overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-slate-900' : 'bg-purple-50/30'}`}>
      
      {/* COLLAPSIBLE SIDEBAR */}
      <div className={`${isSidebarOpen ? 'w-72 border-r' : 'w-0 overflow-hidden'} flex flex-col pt-4 pb-4 transition-all duration-300 ease-in-out shrink-0 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
        <div className="px-4 min-w-[288px]">
          <p className={`text-[10px] font-extrabold uppercase tracking-widest mb-4 mt-2 px-2 ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`}>Asset Intelligence</p>
          <nav className="space-y-1.5 mb-8">
            <button onClick={() => setActiveTab('opportunity')} className={`w-full flex items-center space-x-3 p-3 rounded-xl font-bold transition ${activeTab === 'opportunity' ? (isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-purple-100 text-purple-700') : (isDarkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-white' : 'text-purple-500 hover:bg-purple-50 hover:text-purple-700')}`}><Activity size={18} /><span>Opportunity Radar</span></button>
            <button onClick={() => setActiveTab('pattern')} className={`w-full flex items-center space-x-3 p-3 rounded-xl font-bold transition ${activeTab === 'pattern' ? (isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-purple-100 text-purple-700') : (isDarkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-white' : 'text-purple-500 hover:bg-purple-50 hover:text-purple-700')}`}><Compass size={18} /><span>Advanced Chart Intel</span></button>
            <button onClick={() => setActiveTab('analyst')} className={`w-full flex items-center space-x-3 p-3 rounded-xl font-bold transition ${activeTab === 'analyst' ? (isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-purple-100 text-purple-700') : (isDarkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-white' : 'text-purple-500 hover:bg-purple-50 hover:text-purple-700')}`}><Bot size={18} /><span>Chief Analyst</span></button>
            <button onClick={() => setActiveTab('risk')} className={`w-full flex items-center space-x-3 p-3 rounded-xl font-bold transition ${activeTab === 'risk' ? (isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-purple-100 text-purple-700') : (isDarkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-white' : 'text-purple-500 hover:bg-purple-50 hover:text-purple-700')}`}><ShieldAlert size={18} /><span>Risk Guardian</span></button>
            <button onClick={() => setActiveTab('sentiment')} className={`w-full flex items-center space-x-3 p-3 rounded-xl font-bold transition ${activeTab === 'sentiment' ? (isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-purple-100 text-purple-700') : (isDarkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-white' : 'text-purple-500 hover:bg-purple-50 hover:text-purple-700')}`}><Newspaper size={18} /><span>Market Mood</span></button>
            <button onClick={() => setActiveTab('video')} className={`w-full flex items-center space-x-3 p-3 rounded-xl font-bold transition ${activeTab === 'video' ? (isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-purple-100 text-purple-700') : (isDarkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-white' : 'text-purple-500 hover:bg-purple-50 hover:text-purple-700')}`}><Film size={18} /><span>Video Broadcast</span></button>
          </nav>
        </div>
        <div className={`mt-auto border-t pt-6 px-4 min-w-[288px] ${isDarkMode ? 'border-slate-700' : 'border-purple-100'}`}>
          <p className={`text-[10px] font-extrabold uppercase tracking-widest mb-3 px-2 ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`}>Watchlist</p>
          <div className="space-y-1.5">
            {watchlist.map(symbol => (<button key={symbol} onClick={() => { setSearchInput(symbol); setCurrentSymbol(symbol); handleSearch({ preventDefault: () => {} }); }} className={`w-full text-left px-4 py-2.5 rounded-xl font-bold transition text-sm ${currentSymbol === symbol ? (isDarkMode ? 'text-indigo-400 bg-slate-700' : 'text-purple-700 bg-purple-100') : (isDarkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-white' : 'text-purple-500 hover:bg-purple-50 hover:text-purple-700')}`}>{symbol}</button>))}
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 lg:p-8 overflow-y-auto relative w-full">
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className={`absolute top-6 left-6 z-10 p-2.5 rounded-xl border shadow-sm transition title="Toggle Sidebar" ${isDarkMode ? 'bg-slate-800 border-slate-600 text-indigo-400 hover:bg-slate-700' : 'bg-white border-purple-200 text-purple-600 hover:bg-purple-50'}`}>
          {isSidebarOpen ? <X size={20}/> : <Menu size={20}/>}
        </button>

        <div className={`max-w-6xl mx-auto transition-all duration-300 ${isSidebarOpen ? 'pl-0' : 'pl-16'}`}>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 p-6 rounded-3xl border shadow-sm transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
            <div className="flex items-center gap-4">
              <div><h2 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>{currentSymbol}</h2><p className={`text-sm font-bold ${isDarkMode ? 'text-slate-400' : 'text-purple-400'}`}>Target Asset Analysis</p></div>
              <button onClick={() => setWatchlist(prev => prev.includes(currentSymbol) ? prev.filter(i => i !== currentSymbol) : [...prev, currentSymbol])} className={`p-2 rounded-full transition ${watchlist.includes(currentSymbol) ? (isDarkMode ? 'text-yellow-400 bg-yellow-400/10' : 'text-yellow-500 bg-yellow-50') : (isDarkMode ? 'text-slate-500 hover:text-yellow-400 hover:bg-slate-700' : 'text-purple-300 hover:text-yellow-500 hover:bg-yellow-50')}`}><Star size={24} fill={watchlist.includes(currentSymbol) ? "currentColor" : "none"} /></button>
            </div>
            <form onSubmit={handleSearch} className="flex gap-3 w-full md:w-auto">
              <input type="text" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder="Search ticker (e.g. INFY.NS)" className={`border rounded-xl px-5 py-3.5 font-bold focus:outline-none w-full md:w-64 transition ${isDarkMode ? 'bg-slate-900 border-slate-600 text-white focus:border-indigo-500' : 'bg-purple-50/50 border-purple-200 text-purple-900 focus:border-purple-500 focus:bg-white'}`}/>
              <button type="submit" className={`text-white px-6 py-3.5 rounded-xl font-bold flex items-center gap-2 transition shadow-lg ${isDarkMode ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20' : 'bg-purple-600 hover:bg-purple-500 shadow-purple-500/20'}`}><Search size={18} /> Analyze</button>
            </form>
          </motion.div>

          {tradeMessage.text && (
            <div className={`mb-6 p-4 rounded-xl font-bold border flex items-center gap-2 ${tradeMessage.type === 'success' ? (isDarkMode ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-green-100 text-green-700 border-green-200') : (isDarkMode ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-red-100 text-red-700 border-red-200')}`}>
              {tradeMessage.text}
            </div>
          )}

          <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
            
            {activeTab === 'opportunity' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"><div className={`lg:col-span-1 p-8 rounded-3xl border shadow-sm relative overflow-hidden flex flex-col ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}><h3 className={`text-xl font-extrabold mb-6 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><Activity className={isDarkMode ? 'text-indigo-400' : 'text-purple-600'} size={24}/> Opportunity Radar</h3>{loading ? <div className={`animate-pulse h-32 rounded-2xl ${isDarkMode ? 'bg-slate-700' : 'bg-purple-100'}`}></div> : agentData && !agentData.error ? (<><div className={`rounded-2xl p-5 mb-6 border ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}><p className={`text-xs uppercase font-extrabold mb-1 ${isDarkMode ? 'text-slate-400' : 'text-purple-400'}`}>Signal</p><p className={`text-2xl font-black ${agentData.signal.includes("BUY") ? "text-green-500" : agentData.signal.includes("HOLD") ? "text-yellow-500" : "text-red-500"}`}>{agentData.signal}</p></div><div className="flex justify-between items-center text-sm mb-8 font-bold"><span className={isDarkMode ? 'text-slate-400' : 'text-purple-500'}>Current Price</span><span className={`font-mono text-2xl ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>₹{agentData.current_price}</span></div><div className={`mt-auto pt-5 border-t ${isDarkMode ? 'border-slate-700' : 'border-purple-100'}`}><div className="flex gap-3"><input type="number" min="1" value={sharesToBuy} onChange={(e) => setSharesToBuy(e.target.value)} className={`w-24 border rounded-xl px-4 font-bold text-center focus:outline-none transition ${isDarkMode ? 'bg-slate-900 border-slate-600 text-white focus:border-indigo-500' : 'bg-purple-50 border-purple-200 text-purple-900 focus:border-purple-500 focus:bg-white'}`}/><button onClick={handleBuyStock} className="flex-1 bg-green-500 hover:bg-green-400 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-green-500/20"><ShoppingCart size={18}/> Execute Buy</button></div></div></>) : <p className="text-red-500 font-bold">{agentData?.error || "Failed to load data."}</p>}</div><div className={`lg:col-span-2 p-8 rounded-3xl border shadow-sm relative h-[400px] ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}><h3 className={`text-xl font-extrabold mb-6 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><TrendingUp className={isDarkMode ? 'text-indigo-400' : 'text-purple-600'} size={24}/> 30-Day Trend</h3>{loading ? <div className={`animate-pulse h-[250px] rounded-2xl ${isDarkMode ? 'bg-slate-700' : 'bg-purple-100'}`}></div> : chartData.length > 0 ? (<ResponsiveContainer width="100%" height={280}><LineChart data={chartData}><CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#f3e8ff'} vertical={false} /><XAxis dataKey="date" stroke={isDarkMode ? '#818cf8' : '#a855f7'} tick={{ fontSize: 12, fontWeight: 600, fill: isDarkMode ? '#6366f1' : '#8b5cf6' }} /><YAxis domain={['auto', 'auto']} stroke={isDarkMode ? '#818cf8' : '#a855f7'} tick={{ fontSize: 12, fontWeight: 600, fill: isDarkMode ? '#6366f1' : '#8b5cf6' }} tickFormatter={(val) => `₹${val}`} /><RechartsTooltip contentStyle={{ backgroundColor: isDarkMode ? '#0f172a' : '#ffffff', borderColor: isDarkMode ? '#334155' : '#e9d5ff', borderRadius: '12px', fontWeight: 'bold', color: isDarkMode ? '#e2e8f0' : '#581c87' }} /><Line type="monotone" dataKey="price" stroke={isDarkMode ? '#818cf8' : '#9333ea'} strokeWidth={4} dot={false} activeDot={{ r: 6, fill: isDarkMode ? '#6366f1' : '#a855f7', stroke: '#fff', strokeWidth: 2 }} /></LineChart></ResponsiveContainer>) : <p className={`font-medium ${isDarkMode ? 'text-slate-400' : 'text-purple-400'}`}>No chart data available.</p>}</div></div>
            )}
            
            {activeTab === 'pattern' && <PatternTab patternData={patternData} loading={loading} interval={patternInterval} setInterval={setPatternInterval} activeIndicators={activeIndicators} toggleIndicator={handleToggleIndicator} onApply={fetchPatternData} isDarkMode={isDarkMode} />}
            
            {activeTab === 'analyst' && (
              <div className={`p-8 rounded-3xl border shadow-sm relative min-h-[500px] flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}><div className="mb-8"><h3 className={`text-2xl font-extrabold flex items-center gap-3 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><Bot className={isDarkMode ? 'text-indigo-400' : 'text-purple-600'} size={28}/> Chief Analyst Report</h3></div>{loading ? <div className="animate-pulse space-y-6"><div className={`h-32 rounded-2xl ${isDarkMode ? 'bg-slate-700' : 'bg-purple-100'}`}></div></div> : summaryData && summaryData.factors ? (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8"><div><div className="grid grid-cols-1 md:grid-cols-4 gap-4">{summaryData.factors.map((f, i) => (<div key={i} className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}><div className="flex justify-between mb-3"><p className={`font-extrabold text-sm ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>{f.name}</p><span className={`text-[10px] font-black px-3 py-1 rounded-lg ${f.status.includes('Bullish') ? (isDarkMode ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700') : f.status.includes('Bearish') ? (isDarkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-700') : (isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-200 text-slate-700')}`}>{f.status}</span></div><p className={`text-xs font-medium leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-purple-600'}`}>{f.explanation}</p></div>))}</div></div><div className="grid grid-cols-1 lg:grid-cols-3 gap-6"><div className={`lg:col-span-2 p-6 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-purple-200'}`}><h4 className={`font-extrabold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-purple-800'}`}><Activity size={20} className={isDarkMode ? 'text-indigo-400' : 'text-purple-500'}/> Deep Analysis</h4><p className={`text-sm font-medium leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-purple-700'}`}>{summaryData.deep_analysis}</p></div><div className={`lg:col-span-1 p-8 rounded-2xl flex flex-col justify-center text-center shadow-lg ${isDarkMode ? 'bg-indigo-900/50 border border-indigo-500/30' : 'bg-purple-600 shadow-purple-500/20'}`}><h4 className={`font-black mb-4 uppercase text-xs tracking-widest ${isDarkMode ? 'text-indigo-300' : 'text-purple-200'}`}>Verdict</h4><p className={`text-xl font-bold italic leading-tight ${isDarkMode ? 'text-white' : 'text-white'}`}>"{summaryData.verdict}"</p></div></div></motion.div>) : <p className="text-red-500 font-bold">{summaryData?.error || "AI Analyst data is unavailable."}</p>}</div>
            )}
            
            {/* UPDATED RISK GUARDIAN UI */}
            {activeTab === 'risk' && (
              <div className="flex flex-col gap-6">
                {loading ? (
                  <div className={`p-8 rounded-3xl border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
                    <div className={`animate-pulse h-48 w-full rounded-2xl ${isDarkMode ? 'bg-slate-700' : 'bg-purple-100'}`}></div>
                  </div>
                ) : riskData && !riskData.error ? (
                  <>
                    {/* ALL 8 METRICS AT THE TOP */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'Ann. Volatility', value: riskData.ann_volatility },
                        { label: 'Value at Risk (95%)', value: riskData.var_95 },
                        { label: '52W Drawdown', value: riskData.drawdown },
                        { label: 'Trend vs 200-SMA', value: riskData.trend_dist },
                        { label: '14-Day RSI', value: riskData.rsi },
                        { label: 'Avg Daily Volume', value: riskData.liquidity },
                        { label: 'Volatility (Beta)', value: riskData.beta },
                        { label: 'P/E Ratio', value: riskData.pe_ratio },
                      ].map((metric, i) => (
                        <div key={i} className={`p-4 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
                          <p className={`uppercase text-[10px] font-extrabold mb-1 ${isDarkMode ? 'text-slate-400' : 'text-purple-400'}`}>{metric.label}</p>
                          <p className={`text-lg font-black truncate ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>{metric.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* SCROLLABLE CONCISE REPORT BELOW */}
                    <div className={`p-8 rounded-3xl border shadow-sm relative overflow-hidden flex flex-col ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
                      <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
                      <h4 className={`text-2xl font-extrabold mb-6 flex items-center gap-3 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}>
                        <ShieldAlert className={isDarkMode ? 'text-red-400' : 'text-red-500'} size={28}/> 
                        Risk Guardian Briefing
                      </h4>
                      <div className={`text-sm font-medium whitespace-pre-wrap leading-relaxed overflow-y-auto max-h-[400px] pr-4 custom-scrollbar ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {riskData.risk_summary}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className={`p-8 rounded-3xl border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
                    <p className="text-red-500 font-bold">{riskData?.error || "Failed to load risk data."}</p>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'sentiment' && (
              <div className={`p-8 rounded-3xl border shadow-sm relative transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}><h3 className={`text-2xl font-extrabold mb-8 flex items-center gap-3 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><Newspaper className={isDarkMode ? 'text-indigo-400' : 'text-purple-600'} size={28}/> Market Mood</h3>{loading ? <div className={`animate-pulse h-64 rounded-2xl w-full ${isDarkMode ? 'bg-slate-700' : 'bg-purple-100'}`}></div> : sentimentData && !sentimentData.error ? (<div className="flex flex-col lg:flex-row gap-6"><div className="lg:w-1/2 flex flex-col gap-6"><div className={`p-8 rounded-2xl border text-center flex flex-col justify-center ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}><p className={`font-extrabold uppercase text-xs mb-4 tracking-widest ${isDarkMode ? 'text-slate-400' : 'text-purple-400'}`}>Sentiment Score</p><span className={`text-6xl font-black mb-2 ${sentimentData.sentiment.includes("BULLISH") ? "text-green-500" : sentimentData.sentiment.includes("BEARISH") ? "text-red-500" : "text-yellow-500"}`}>{sentimentData.sentiment}</span></div><div className={`p-6 rounded-2xl flex-1 shadow-lg ${isDarkMode ? 'bg-indigo-900/40 border border-indigo-500/20' : 'bg-purple-600 shadow-purple-500/20'}`}><h4 className={`font-black mb-3 uppercase text-xs tracking-widest ${isDarkMode ? 'text-indigo-300' : 'text-purple-200'}`}>Psychological Breakdown</h4><p className="text-white text-sm font-medium italic leading-relaxed">"{sentimentData.fomo_analysis}"</p></div></div><div className={`lg:w-1/2 p-6 rounded-2xl border shadow-sm flex flex-col ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-purple-200'}`}><h4 className={`font-extrabold mb-4 uppercase text-sm border-b pb-4 flex items-center gap-2 ${isDarkMode ? 'text-white border-slate-700' : 'text-purple-900 border-purple-100'}`}><Zap size={20} className="text-yellow-500"/>AI News Impact</h4><div className="space-y-4 mb-2">{sentimentData.news_impact?.map((imp, i) => (<div key={i} className={`flex gap-3 items-start p-4 rounded-xl border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-purple-50 border-purple-100'}`}><span className={`font-bold mt-0.5 ${isDarkMode ? 'text-indigo-400' : 'text-purple-500'}`}>↳</span><p className={`font-medium text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-purple-800'}`}>{imp}</p></div>))}</div></div></div>) : <p className="text-red-500 font-bold">{sentimentData?.error || "Failed to load news data."}</p>}</div>
            )}
            
            {activeTab === 'video' && (
              <div className={`p-8 rounded-3xl border shadow-sm relative min-h-[450px] flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                    <h3 className={`text-2xl font-extrabold flex items-center gap-3 ${isDarkMode ? 'text-white' : 'text-purple-900'}`}><Film className={isDarkMode ? 'text-fuchsia-400' : 'text-purple-600'} size={28}/> Video Studio</h3>
                  </div>
                  <button onClick={handleGenerateVideo} disabled={videoLoading} className={`text-white font-bold py-3.5 px-6 rounded-xl transition flex items-center gap-2 shadow-lg w-full md:w-auto justify-center ${isDarkMode ? 'bg-fuchsia-600 hover:bg-fuchsia-500 shadow-fuchsia-500/20' : 'bg-purple-600 hover:bg-purple-500 shadow-purple-500/20'}`}>
                    {videoLoading ? <RefreshCw className="animate-spin" size={20}/> : <PlayCircle size={20}/>}
                    {videoLoading ? 'Rendering Production...' : 'Produce Broadcast'}
                  </button>
                </div>
                <div className={`flex-1 rounded-2xl border flex justify-center items-center p-6 relative overflow-hidden ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-purple-50 border-purple-100'}`}>
                  {videoLoading ? (
                    <div className="text-center">
                      <div className={`animate-spin rounded-full h-14 w-14 border-b-4 mx-auto mb-5 ${isDarkMode ? 'border-fuchsia-500' : 'border-purple-600'}`}></div>
                      <p className={`font-bold text-lg ${isDarkMode ? 'text-fuchsia-400' : 'text-purple-700'}`}>Generating Teleprompter Script & Rendering Video...</p>
                    </div>
                  ) : videoData && !videoData.error ? (
                    <div className="w-full flex flex-col md:flex-row gap-8 h-full items-center">
                      <div className="md:w-2/3 h-full flex items-center justify-center bg-black rounded-xl overflow-hidden shadow-xl border border-slate-700">
                        <video key={videoData.video_url} src={videoData.video_url} controls autoPlay playsInline className="max-w-full max-h-[350px] w-full object-cover" />
                      </div>
                      <div className={`md:w-1/3 p-6 rounded-xl border h-full overflow-y-auto shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-purple-100'}`}>
                        <p className={`uppercase font-black tracking-widest text-xs mb-4 ${isDarkMode ? 'text-fuchsia-400' : 'text-purple-400'}`}>Teleprompter Script</p>
                        <p className={`font-medium italic leading-relaxed text-sm ${isDarkMode ? 'text-slate-300' : 'text-purple-800'}`}>"{videoData.script}"</p>
                      </div>
                    </div>
                  ) : (
                    <div className={`text-center py-10 ${isDarkMode ? 'text-slate-500' : 'text-purple-400'}`}>
                      <Film size={72} className="mx-auto mb-6 opacity-30"/>
                      <p className={`text-xl font-bold ${isDarkMode ? 'text-fuchsia-400' : 'text-purple-600'}`}>Studio is standing by.</p>
                      <p className="text-sm mt-2 font-medium">{videoData?.error || "Click Produce Broadcast to start the engine."}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [user, setUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // ADD CSS for the custom scrollbar
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .custom-scrollbar::-webkit-scrollbar { width: 8px; }
      .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
      .custom-scrollbar::-webkit-scrollbar-thumb { background-color: rgba(156, 163, 175, 0.5); border-radius: 20px; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  if (!user) return <AuthPage onLogin={(userData) => setUser(userData)} isDarkMode={isDarkMode} />;
  return (
    <Router>
      <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 text-white selection:bg-indigo-500/30' : 'bg-purple-50 text-slate-900 selection:bg-purple-200'}`}>
        <TopNavigation user={user} onLogout={() => setUser(null)} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        <div className="flex-1">
          <Routes>
            <Route path="/dashboard" element={<StockDashboard isDarkMode={isDarkMode} />} />
            <Route path="/screener" element={<ScreenerPage isDarkMode={isDarkMode} />} />
            <Route path="/portfolio" element={<PortfolioPage isDarkMode={isDarkMode} />} />
            <Route path="/advisor" element={<AdvisorPage isDarkMode={isDarkMode} />} />
            <Route path="/chat" element={<GlobalChatPage isDarkMode={isDarkMode} />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;