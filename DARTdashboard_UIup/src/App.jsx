import React, { useState } from 'react';
import { Search, LayoutDashboard } from 'lucide-react';
import CompanyProfile from './components/CompanyProfile';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('00126256');
  const [globalSearch, setGlobalSearch] = useState('');

  const COMPANIES = [
    { name: '삼성생명', code: '00126256' },
    { name: '한화생명', code: '00113058' },
    { name: '교보생명', code: '00112882' },
    { name: '신한라이프', code: '00137517' }
  ];

  const getCorpName = (code) => {
    const corp = COMPANIES.find(c => c.code === code);
    return corp ? corp.name : '';
  };

  return (
    <div className="dashboard-container">
      {/* Kyobo Enterprise Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-title">
            <div style={{ color: '#00458E', fontWeight: '800', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}>
              <img src="/kyobo-logo.png" alt="Kyobo Logo" style={{ height: '28px', objectFit: 'contain' }} />
              KYOBO 교보생명
            </div>
            <div style={{ color: 'var(--on-surface)', fontSize: '1rem', fontWeight: '700', marginTop: '0.2rem' }}>
              OpenDART
            </div>
          </div>
        </div>
        <div className="nav-menu">
          {COMPANIES.map(corp => (
            <button
              key={corp.code}
              className={`nav-item ${activeTab === corp.code ? 'active' : ''}`}
              onClick={() => setActiveTab(corp.code)}
            >
              <div className="status-dot" style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: activeTab === corp.code ? 'white' : 'transparent',
                border: activeTab === corp.code ? 'none' : '2px solid var(--outline-variant)',
              }} />
              {corp.name} 대시보드
            </button>
          ))}
        </div>
      </div>

      {/* Main Glass Canvas — Stitch Glassmorphism */}
      <div className="main-content">
        <div className="topbar">
          <div className="search-bar">
            <Search size={18} color="var(--primary)" />
            <input type="text" placeholder="통합 계정과목명 검색 (예: 자본금)..." value={globalSearch} onChange={e => setGlobalSearch(e.target.value)} />
          </div>

        </div>

        {/* Company Dashboard Inject */}
        <CompanyProfile corpCode={activeTab} corpName={getCorpName(activeTab)} globalSearch={globalSearch} />

      </div>
    </div>
  );
}

export default App;
