import { motion } from 'framer-motion';
import { 
  ShieldCheck, FlaskConical, Wand2, Rocket, Zap, CheckCircle2, Sparkles, Scale, Server, 
  Activity, Database, Key, LayoutDashboard, Cpu, Building, Landmark, ShieldAlert, PieChart, 
  BarChart2, Globe, Smartphone, LineChart
} from 'lucide-react';
import { itemVariants, staggerContainer } from './SlideUtils';

// Slide 13: Enterprise Security & Data Privacy (Gamal)
export const SecuritySlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <ShieldCheck size={14} /> 13 - SECURITY & PRIVACY
    </div>
    <div className="slide-section-name">SPEAKER: GAMAL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Enterprise <span className="text-gradient">Security</span> Architecture
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', justifyContent: 'center' }}>
        <motion.p variants={itemVariants} style={{ fontSize: '1.3rem', lineHeight: 1.6 }}>
          Every company's financial data remains completely isolated and protected. Security is enforced across every layer.
        </motion.p>
        <ul className="slide-bullets" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
          <motion.li variants={itemVariants} className="bullet-item">Multi-tenant data isolation</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Secure authentication (JWT)</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Protected AI integrations</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Protected background services</motion.li>
        </ul>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem', background: 'rgba(255,255,255,0.02)' }}>
        {[
          { icon: <Key size={24} color="#f43f5e" />, text: 'Authentication Layer', color: 'rgba(244, 63, 94, 0.1)' },
          { icon: <Server size={24} color="#fbbf24" />, text: 'Service Layer', color: 'rgba(251, 191, 36, 0.1)' },
          { icon: <Database size={24} color="#10b981" />, text: 'Database Layer', color: 'rgba(16, 185, 129, 0.1)' }
        ].map((layer, idx) => (
          <motion.div variants={itemVariants} key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', background: layer.color, padding: '1rem 2rem', borderRadius: '12px', width: '80%' }}>
            <div style={{ background: 'var(--bg-color)', padding: '0.75rem', borderRadius: '50%' }}>{layer.icon}</div>
            <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>{layer.text}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </div>
);

// Slide 14: Scenario Simulator (Gamal)
export const ScenarioSimulatorSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <FlaskConical size={14} /> 14 - SCENARIO SIMULATOR
    </div>
    <div className="slide-section-name">SPEAKER: GAMAL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Evaluate Strategic <span className="text-gradient">Decisions</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <Wand2 size={16} /> WHAT-IF SCENARIOS
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
          {['Hire new employees', 'Attract investors', 'Plan large events', 'Launch new products', 'Add recurring revenue'].map((item, idx) => (
            <motion.div variants={itemVariants} key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 500, fontSize: '1rem' }}>
              <Wand2 size={16} color="var(--accent-secondary)" /> {item}
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', background: 'rgba(255,255,255,0.02)' }}>
        <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '2rem' }}>
          AI IMPACT ANALYSIS
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {[
            { label: 'CASH FLOW', value: '+18.4%', color: '#10b981' },
            { label: 'PROFITABILITY', value: '+8.1%', color: '#10b981' },
            { label: 'STABILITY', value: 'High', color: '#38bdf8' },
            { label: 'RISK SCORE', value: 'Low', color: '#10b981' }
          ].map((metric, idx) => (
            <motion.div variants={itemVariants} key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-secondary)', fontWeight: 600, marginBottom: '0.5rem' }}>{metric.label}</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: metric.color }}>{metric.value}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 15: Competitors (Gamal)
export const CompetitorsSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Scale size={14} /> 15 - COMPETITORS
    </div>
    <div className="slide-section-name">SPEAKER: GAMAL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      How We <span className="text-gradient">Stand Out</span>
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', flex: 1 }}>
      {[
        { title: 'Spreadsheets', icon: '📝', pros: 'Highly flexible, Free', cons: 'Manual entry, Error-prone, No automation', color: 'var(--text-muted)' },
        { title: 'Legacy ERPs', icon: '🏢', pros: 'Comprehensive, Established', cons: 'Expensive, Complex setup, Slow UI', color: 'var(--text-muted)' },
        { title: 'FinSight', icon: '🚀', pros: 'AI-Powered, Automated, Real-time, Secure', cons: 'None', color: 'var(--accent-primary)', highlight: true }
      ].map((comp, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', padding: '2rem', border: comp.highlight ? '1px solid var(--accent-primary)' : undefined, background: comp.highlight ? 'rgba(56, 189, 248, 0.05)' : undefined }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{comp.icon}</div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem', color: comp.color }}>{comp.title}</h3>
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>STRENGTHS</div>
            <div style={{ fontSize: '1rem' }}>{comp.pros}</div>
          </div>
          <div style={{ marginTop: 'auto' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>WEAKNESSES</div>
            <div style={{ fontSize: '1rem', color: comp.highlight ? '#10b981' : '#f43f5e' }}>{comp.cons}</div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 16: Real-Time Dashboard (Gamal)
export const RealTimeDashboardSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <LayoutDashboard size={14} /> 16 - REAL-TIME
    </div>
    <div className="slide-section-name">SPEAKER: GAMAL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Real-Time <span className="text-gradient">Experience</span>
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
      <motion.p variants={itemVariants} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', textAlign: 'center', maxWidth: '900px', lineHeight: 1.5 }}>
        FinSight uses live communication technology (SignalR) to instantly synchronize updates across the platform without manual page refreshes.
      </motion.p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', width: '100%', marginTop: '2rem' }}>
        {[
          { icon: <Zap size={40} color="#38bdf8" />, label: 'Instant Sync', desc: 'Alerts & Forecasts' },
          { icon: <Activity size={40} color="#10b981" />, label: 'Live Data', desc: 'Zero manual refreshes' },
          { icon: <Server size={40} color="#a855f7" />, label: 'SignalR Tech', desc: 'Seamless websockets' }
        ].map((item, idx) => (
          <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '3rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '50%' }}>{item.icon}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{item.label}</div>
            <div style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>{item.desc}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </div>
);

// Slide 17: Automated Background Intelligence (Gamal)
export const BackgroundIntelligenceSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Cpu size={14} /> 17 - BACKGROUND AI
    </div>
    <div className="slide-section-name">SPEAKER: GAMAL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Automated Background <span className="text-gradient">Intelligence</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', justifyContent: 'center' }}>
        <motion.p variants={itemVariants} style={{ fontSize: '1.3rem', lineHeight: 1.6 }}>
          FinSight works behind the scenes to keep insights up to date, zero user intervention required.
        </motion.p>
        <ul className="slide-bullets" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
          <motion.li variants={itemVariants} className="bullet-item">Nightly AI batch forecasting (Hangfire)</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Continuous risk monitoring</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Autonomous LLM orchestration (LangFlow)</motion.li>
        </ul>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 10, ease: 'linear' }} style={{ position: 'relative' }}>
          <div style={{ width: '150px', height: '150px', border: '2px dashed var(--accent-primary)', borderRadius: '50%', opacity: 0.5 }} />
          <Cpu size={48} color="var(--accent-primary)" style={{ position: 'absolute', top: '51px', left: '51px' }} />
        </motion.div>
        
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontWeight: 700, fontSize: '1.5rem', marginBottom: '0.5rem' }}>Focus on Decisions</div>
          <div style={{ color: 'var(--text-muted)' }}>We handle the manual processes.</div>
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 18: Future Work Phase 1 (Gamal)
export const FutureWorkPhase1Slide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Rocket size={14} /> 18 - ROADMAP PHASE 1
    </div>
    <div className="slide-section-name">SPEAKER: GAMAL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '2rem', marginTop: '2rem' }}>
      Product Roadmap: <span className="text-gradient">Integrations & AI</span>
    </motion.h1>
    
    <motion.p variants={itemVariants} style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
      Opportunities to further enhance FinSight's capabilities and deliver even greater value.
    </motion.p>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', flex: 1 }}>
      {[
        { icon: <Building size={32} color="#38bdf8" />, title: 'ERP & Accounting', desc: 'Integrate QuickBooks, Xero, SAP & Oracle to automatically sync financial data without CSVs.' },
        { icon: <Landmark size={32} color="#10b981" />, title: 'Open Banking', desc: 'Connect directly with bank APIs for real-time transaction imports, eliminating manual uploads.' },
        { icon: <ShieldAlert size={32} color="#f43f5e" />, title: 'Anomaly & Fraud', desc: 'Leverage machine learning to identify unusual transactions and alert users to potential fraud.' },
        { icon: <PieChart size={32} color="#a855f7" />, title: 'Budget & Variance', desc: 'Create annual budgets, compare actual performance vs targets, and get AI explanations for variances.' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', width: '60px', height: '60px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {item.icon}
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{item.title}</div>
          <div style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.desc}</div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 19: Future Work Phase 2 (Gamal)
export const FutureWorkPhase2Slide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Rocket size={14} /> 19 - ROADMAP PHASE 2
    </div>
    <div className="slide-section-name">SPEAKER: GAMAL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '2rem', marginTop: '2rem' }}>
      Product Roadmap: <span className="text-gradient">Expansion & KPIs</span>
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', flex: 1 }}>
      {[
        { icon: <BarChart2 size={32} color="#fbbf24" />, title: 'Industry Benchmarking', desc: 'Anonymously compare financial performance against industry averages to find growth opportunities.' },
        { icon: <Globe size={32} color="#38bdf8" />, title: 'Multi-Currency', desc: 'Manage global ops with automatic exchange-rate conversions and cross-region consolidated reporting.' },
        { icon: <Smartphone size={32} color="#10b981" />, title: 'Mobile Application', desc: 'Native iOS and Android apps for real-time alerts, forecasting, and AI assistance on the go.' },
        { icon: <LineChart size={32} color="#a855f7" />, title: 'Executive KPI Dashboard', desc: 'Customizable metrics including EBITDA, CLV, CAC, Burn Rate, Gross Margin, and Cash Runway.' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', width: '60px', height: '60px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {item.icon}
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{item.title}</div>
          <div style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.desc}</div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 20: Conclusion (Gamal)
export const ConclusionSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <CheckCircle2 size={14} /> 20 - CONCLUSION
    </div>
    <div className="slide-section-name">SPEAKER: GAMAL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      What we <span className="text-gradient">achieved</span>
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
      {[
        'Interactive Dashboard',
        'AI Cash Forecasting',
        'Virtual AI Assistant',
        'Scenario Simulator',
        'Smart Notifications',
        'Secure Architecture'
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 600, color: '#10b981' }}>{item}</div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 21: Thank You (Gamal)
export const ThankYouSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
    <div className="slide-section-name" style={{ right: '2rem', top: '2rem', position: 'absolute' }}>THANK YOU</div>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
      <motion.div variants={itemVariants} style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, #38bdf8, #a855f7)', borderRadius: '50%', opacity: 0.2, filter: 'blur(20px)' }} />
        <div style={{ position: 'absolute', inset: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)' }} />
        <div style={{ position: 'absolute', inset: '25px', background: 'linear-gradient(135deg, #38bdf8, #c084fc)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(168, 85, 247, 0.3)' }}>
          <Sparkles size={32} color="#fff" />
        </div>
      </motion.div>
      
      <motion.h1 variants={itemVariants} style={{ fontSize: '6rem', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1 }}>
        Thank <span className="text-gradient">You</span>
      </motion.h1>
      <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>Questions?</motion.p>
    </motion.div>
  </div>
);
