import React, { useState, useMemo } from 'react';
import { 
  BarChart3, Search, Layout, Globe, Layers, Star, 
  Activity, Settings, Moon, Sun, Bell, User, Plus
} from 'lucide-react';
import './App.css';

// --- Data Definitions ---
interface StockData {
  id: string;
  name: string;
  price: string;
  change: string;
  isUp: boolean;
}

const INDICES = [
  { name: 'KOSPI 지수', price: '6,473.32', change: '-0.04%', isUp: false },
  { name: 'KOSDAQ 지수', price: '1,174.65', change: '+0.03%', isUp: true },
  { name: 'S&P 500', price: '7,108.40', change: '-0.41%', isUp: false },
  { name: '나스닥 종합', price: '24,438.50', change: '-0.89%', isUp: false },
  { name: '다우 존스', price: '49,310.32', change: '-0.36%', isUp: false }
];

const STOCKS: Record<string, StockData[]> = {
  KR: [
    { id: '005930', name: '삼성전자', price: '217,000', change: '-3.34%', isUp: false },
    { id: '000660', name: 'SK하이닉스', price: '1,202,000', change: '+1.88%', isUp: true },
    { id: '005380', name: '현대차', price: '511,000', change: '-3.95%', isUp: false },
    { id: '035720', name: '카카오', price: '47,850', change: '-1.14%', isUp: false }
  ],
  US: [
    { id: 'TSLA', name: 'Tesla Inc', price: '373.72', change: '+3.56%', isUp: true },
    { id: 'NVDA', name: 'NVIDIA', price: '924.50', change: '+2.85%', isUp: true },
    { id: 'AAPL', name: 'Apple Inc', price: '185.40', change: '+0.10%', isUp: true },
    { id: 'MSFT', name: 'Microsoft', price: '420.20', change: '-0.15%', isUp: false }
  ],
  ETF: [
    { id: 'KODEX200', name: 'KODEX 200', price: '35,420', change: '+0.85%', isUp: true },
    { id: 'QQQ', name: 'Invesco QQQ Trust', price: '438.20', change: '+1.15%', isUp: true },
    { id: 'SOXX', name: 'iShares Semiconductor', price: '224.15', change: '+2.30%', isUp: true }
  ]
};

// --- Sub-components ---
const Sparkline: React.FC<{ isUp: boolean }> = ({ isUp }) => (
  <svg className="sparkline" viewBox="0 0 100 40">
    <path 
      d={`M0,${isUp?35:5} L20,${isUp?25:20} L40,${isUp?30:10} L60,${isUp?15:30} L80,${isUp?20:25} L100,${isUp?5:35}`} 
      fill="none" 
      stroke={isUp ? 'var(--up-color)' : 'var(--down-color)'} 
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const App: React.FC = () => {
  const [market, setMarket] = useState('KR');
  const [selectedStock, setSelectedStock] = useState<StockData>(STOCKS.KR[0]);
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.body.setAttribute('data-theme', next);
  };

  const handleMarketChange = (m: string) => {
    setMarket(m);
    setSelectedStock(STOCKS[m][0]);
  };

  return (
    <div className="app-grid">
      <header>
        <div className="brand" onClick={() => window.location.reload()}>
          <BarChart3 size={28} />
          STOCKBOARD PRO
        </div>
        <div className="search-box">
          <div className="search-icon"><Search size={20} /></div>
          <input type="text" placeholder="종목 코드, 기업명 또는 지수 검색" />
        </div>
        <div style={{ flex: 1 }}></div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="theme-btn"><Bell size={20} /></button>
          <button className="theme-btn"><User size={20} /></button>
        </div>
      </header>

      <aside className="sidebar">
        <div 
          className={`nav-item ${market === 'KR' ? 'active' : ''}`} 
          onClick={() => handleMarketChange('KR')}
        >
          <Layout size={20} /> <span>대한민국 시장</span>
        </div>
        <div 
          className={`nav-item ${market === 'US' ? 'active' : ''}`} 
          onClick={() => handleMarketChange('US')}
        >
          <Globe size={20} /> <span>미국 시장</span>
        </div>
        <div 
          className={`nav-item ${market === 'ETF' ? 'active' : ''}`} 
          onClick={() => handleMarketChange('ETF')}
        >
          <Layers size={20} /> <span>글로벌 ETF</span>
        </div>
        <div style={{ height: '1px', background: 'var(--border-color)', margin: '16px 0' }}></div>
        <div className="nav-item"><Star size={20} /> <span>관심 종목</span></div>
        <div className="nav-item"><Activity size={20} /> <span>시장 분석</span></div>
        <div className="nav-item"><Settings size={20} /> <span>설정</span></div>
      </aside>

      <main className="main-content">
        <div className="indices-bar">
          {INDICES.map(idx => (
            <div key={idx.name} className="index-pill">
              <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '4px' }}>{idx.name}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '16px', fontWeight: '800' }}>{idx.price}</span>
                <span style={{ fontSize: '13px', fontWeight: '700', color: idx.isUp ? 'var(--up-color)' : 'var(--down-color)' }}>{idx.change}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="detail-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: '700' }}>
                {selectedStock.name} <span style={{ color: 'var(--text-secondary)', fontWeight: '400' }}>{selectedStock.id}</span>
              </h2>
              <div className="price-display">
                {market === 'US' ? '$' : '₩'}{selectedStock.price}
                <span style={{ fontSize: '20px', color: selectedStock.isUp ? 'var(--up-color)' : 'var(--down-color)' }}>
                  {selectedStock.change} {selectedStock.isUp ? '▲' : '▼'}
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>실시간 시장가 • 2026년 4월 24일 15:30 KST 기준</p>
            </div>
            <button style={{ 
              padding: '12px 28px', 
              borderRadius: '14px', 
              background: 'var(--accent-color)', 
              color: 'white', 
              border: 'none', 
              fontWeight: '700', 
              cursor: 'pointer', 
              boxShadow: '0 4px 12px rgba(37,99,235,0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Plus size={20} /> 관심 등록
            </button>
          </div>

          <div className="chart-placeholder">
            <svg width="100%" height="100%" viewBox="0 0 1000 400">
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-color)" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="var(--accent-color)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,350 Q200,320 400,340 T600,200 T800,250 T1000,100" fill="none" stroke="var(--accent-color)" strokeWidth="4" />
              <path d="M0,350 Q200,320 400,340 T600,200 T800,250 T1000,100 V400 H0 Z" fill="url(#grad)" />
            </svg>
          </div>
        </div>

        <div className="watchlist-section">
          <h3 style={{ fontSize: '20px', marginBottom: '20px', fontWeight: '700' }}>주요 시장 종목</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>종목 정보</th>
                <th>현재 시세</th>
                <th>등락 현황</th>
                <th>최근 트렌드</th>
              </tr>
            </thead>
            <tbody>
              {STOCKS[market].map(s => (
                <tr key={s.id} onClick={() => setSelectedStock(s)}>
                  <td>
                    <div style={{ fontWeight: '700', fontSize: '16px' }}>{s.name}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{s.id}</div>
                  </td>
                  <td style={{ fontWeight: '700' }}>{s.price}</td>
                  <td style={{ color: s.isUp ? 'var(--up-color)' : 'var(--down-color)', fontWeight: '800' }}>{s.change}</td>
                  <td><Sparkline isUp={s.isUp} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default App;
