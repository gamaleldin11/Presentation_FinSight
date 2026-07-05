import { motion } from 'framer-motion';
import { BarChart3, LineChart, Bell, Bot, ArrowDown } from 'lucide-react';
import { itemVariants, staggerContainer } from './SlideUtils';

// Slide 4: Interactive Dashboard (Carol)
export const DashboardSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <BarChart3 size={14} /> 04 - DASHBOARD
    </div>
    <div className="slide-section-name">SPEAKER: CAROL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Interactive <span className="text-gradient">Dashboard</span>
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ flex: 1, position: 'relative', overflow: 'hidden', padding: 0 }}>
      <div style={{ padding: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Financial Overview</h3>
        <div style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 600 }}>LIVE DATA</div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.1)' }}>
        {[
          { label: 'Total Revenue', value: '$1.24M', trend: '+14.5%' },
          { label: 'Total Expenses', value: '$842K', trend: '-2.4%' },
          { label: 'Net Profit', value: '$398K', trend: '+8.2%' },
          { label: 'Cash Runway', value: '14 mo', trend: 'Stable' }
        ].map((metric, idx) => (
          <motion.div variants={itemVariants} key={idx} style={{ background: 'var(--bg-color)', padding: '2rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{metric.label}</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>{metric.value}</div>
            <div style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 600 }}>{metric.trend}</div>
          </motion.div>
        ))}
      </div>
      
      <div style={{ padding: '2rem', height: '300px', display: 'flex', alignItems: 'flex-end', gap: '2%', justifyContent: 'space-between' }}>
        {[40, 65, 45, 80, 55, 90, 75, 100, 85, 110, 95, 120].map((height, idx) => (
          <motion.div 
            key={idx}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{ duration: 1.5, delay: 0.2 + (idx * 0.05), type: 'spring' }}
            style={{ width: '6%', background: 'linear-gradient(to top, var(--accent-secondary), var(--accent-primary))', borderRadius: '4px 4px 0 0', opacity: 0.8 }}
          />
        ))}
      </div>
    </motion.div>
  </div>
);

// Slide 5: AI Forecasting (Carol)
export const AIForecastingSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <LineChart size={14} /> 05 - FORECASTING
    </div>
    <div className="slide-section-name">SPEAKER: CAROL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      AI Cash Flow <span className="text-gradient">Forecasting</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', justifyContent: 'center' }}>
        <motion.p variants={itemVariants} style={{ fontSize: '1.3rem', lineHeight: 1.6 }}>
          FinSight leverages advanced AI time-series forecasting to predict future cash flow and financial performance.
        </motion.p>
        <ul className="slide-bullets" style={{ fontSize: '1.2rem' }}>
          <motion.li variants={itemVariants} className="bullet-item">Analyzes historical transactions</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Evaluates outstanding receivables & payables</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Generates highly accurate predictions</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Helps anticipate risks and manage liquidity</motion.li>
        </ul>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 400 300" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.5)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
            </linearGradient>
          </defs>
          
          <path d="M 0 250 L 400 250" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="5,5" />
          <path d="M 0 150 L 400 150" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="5,5" />
          <path d="M 0 50 L 400 50" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="5,5" />
          
          <motion.path
            d="M 0 250 C 50 250, 80 180, 150 190 C 220 200, 250 120, 320 80 C 360 50, 400 30, 400 30"
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
          />
          
          <motion.circle cx="320" cy="80" r="8" fill="#38bdf8" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.2, type: 'spring' }} />
          <motion.circle cx="150" cy="190" r="8" fill="#818cf8" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5, type: 'spring' }} />
        </svg>
      </motion.div>
    </div>
  </div>
);

// Slide 6: Smart Alerts (Carol)
export const SmartAlertsSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Bell size={14} /> 06 - SMART ALERTS
    </div>
    <div className="slide-section-name">SPEAKER: CAROL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Proactive <span className="text-gradient">Smart Alerts</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
        <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', lineHeight: 1.6, marginBottom: '1rem' }}>
          FinSight continuously monitors financial activity and proactively notifies businesses about important events before they become problems.
        </motion.p>
        
        {[
          { title: 'Cash Flow Risk', desc: 'Alerts you to impending shortages', color: '#f43f5e' },
          { title: 'Unusual Spending', desc: 'Highlights anomalous transactions', color: '#fbbf24' },
          { title: 'Business Opportunities', desc: 'Identifies growth potentials', color: '#10b981' },
          { title: 'Actionable Guidance', desc: 'AI-generated recommendations', color: '#818cf8' }
        ].map((alert, idx) => (
          <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: `${alert.color}20`, color: alert.color, width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bell size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{alert.title}</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{alert.desc}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '1rem' }}>MONITORING ENGINE</h4>
        
        {['Transaction Stream', 'AI Anomaly Detection', 'Rule-based Thresholds', 'Instant Notification'].map((step, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '80%' }}>
            <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.25rem', borderRadius: '8px', width: '100%', textAlign: 'center', fontWeight: 600, fontSize: '1.1rem' }}>
              {step}
            </motion.div>
            {idx < 3 && (
              <motion.div variants={itemVariants} style={{ padding: '0.5rem 0', color: 'var(--accent-secondary)' }}>
                <ArrowDown size={20} />
              </motion.div>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  </div>
);

// Slide 7: AI Assistant (Carol)
export const AIAssistantSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Bot size={14} /> 07 - AI ASSISTANT
    </div>
    <div className="slide-section-name">SPEAKER: CAROL</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Your Virtual <span className="text-gradient">CFO</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <motion.p variants={itemVariants} style={{ fontSize: '1.3rem', lineHeight: 1.6 }}>
          FinSight's AI Financial Assistant provides intelligent, context-aware financial guidance based on live data.
        </motion.p>
        <ul className="slide-bullets" style={{ fontSize: '1.2rem' }}>
          <motion.li variants={itemVariants} className="bullet-item">Understands your unique cash position</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Reads forecasts, alerts, and history</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Delivers highly personalized insights</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Answers complex business questions instantly</motion.li>
        </ul>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={24} color="#fff" />
          </div>
          <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>FinSight AI</div>
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem' }}>
          <motion.div variants={itemVariants} style={{ alignSelf: 'flex-end', background: 'rgba(56, 189, 248, 0.2)', padding: '1rem 1.5rem', borderRadius: '12px 12px 0 12px', maxWidth: '80%', fontSize: '1rem' }}>
            Why did our net profit drop this month despite higher sales?
          </motion.div>
          
          <motion.div variants={itemVariants} style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.1)', padding: '1rem 1.5rem', borderRadius: '12px 12px 12px 0', maxWidth: '90%', fontSize: '1rem', lineHeight: 1.5 }}>
            I've analyzed your data. While sales increased by 14%, your <strong>operating expenses spiked by 22%</strong>, primarily driven by a new software vendor and increased marketing spend in Q2.
          </motion.div>
          
          <motion.div variants={itemVariants} style={{ alignSelf: 'flex-start', display: 'flex', gap: '0.5rem', padding: '0 1rem' }}>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} style={{ width: '8px', height: '8px', background: 'var(--accent-primary)', borderRadius: '50%' }}/>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} style={{ width: '8px', height: '8px', background: 'var(--accent-primary)', borderRadius: '50%' }}/>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} style={{ width: '8px', height: '8px', background: 'var(--accent-primary)', borderRadius: '50%' }}/>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </div>
);
