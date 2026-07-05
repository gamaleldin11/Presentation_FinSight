import { motion } from 'framer-motion';
import { 
  Target, Users, Heart, Megaphone, Coins, Cpu, Activity, Handshake, Receipt, 
  Sparkles, TrendingUp, ShieldCheck, Zap
} from 'lucide-react';
import { itemVariants, staggerContainer } from './SlideUtils';

// Slide 1: Vision / Hook
export const VisionSlide = () => (
  <div className="slide-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', height: '100%' }}>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', maxWidth: '900px' }}>
      <motion.div variants={itemVariants} style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
        <Sparkles size={48} color="#38bdf8" />
      </motion.div>
      <motion.h1 variants={itemVariants} style={{ fontSize: '4.5rem', fontWeight: 700, lineHeight: 1.1 }}>
        Democratizing Financial <span className="text-gradient">Intelligence</span>
      </motion.h1>
      <motion.p variants={itemVariants} style={{ fontSize: '1.75rem', color: 'var(--text-muted)', lineHeight: 1.5, marginTop: '1rem' }}>
        Replacing the need for a full-time CFO with an always-on, AI-driven forecasting and advisory platform for SMEs.
      </motion.p>
    </motion.div>
  </div>
);

// Slide 2: Customer Segments
export const CustomerSegmentsSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Users size={14} /> CUSTOMER SEGMENTS</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Who We <span className="text-gradient">Serve</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
      {[
        { title: 'SME Owners', desc: '5–200 employees, $500K–$50M revenue. No dedicated finance team.', pain: '82% of SME failures stem from unseen cash flow crises.' },
        { title: 'SME Accountants', desc: 'In-house or outsourced accountants managing multiple small clients.', pain: 'Spend 80% of time on backward-looking reconciliation.' },
        { title: 'Fractional CFOs', desc: 'Consultancies offering part-time CFO services to 10–30 clients.', pain: 'Need scalable tooling to serve more clients without hiring.' }
      ].map((seg, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>{seg.title}</h3>
          <div style={{ fontSize: '1.1rem', color: '#fff', lineHeight: 1.5 }}>{seg.desc}</div>
          <div style={{ marginTop: 'auto', background: 'rgba(244, 63, 94, 0.1)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #f43f5e' }}>
            <span style={{ fontSize: '0.8rem', color: '#f43f5e', fontWeight: 700, textTransform: 'uppercase' }}>Pain Point</span>
            <p style={{ fontSize: '1rem', marginTop: '0.5rem' }}>{seg.pain}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 3: Value Proposition
export const ValuePropSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Target size={14} /> VALUE PROPOSITION</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      See the Future Before it <span className="text-gradient">Happens</span>
    </motion.h1>
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {[
          { icon: <TrendingUp color="#10b981" />, title: '90-Day AI Forecasting', desc: 'Predicts cash shortages using time-series AI (TimeGPT).' },
          { icon: <ShieldCheck color="#38bdf8" />, title: 'Proactive Risk Alerts', desc: 'Anomaly detection with AI-generated suggested actions.' },
          { icon: <Zap color="#fbbf24" />, title: 'Natural Language AI CFO', desc: 'Ask complex financial questions in plain English.' },
          { icon: <Activity color="#a855f7" />, title: 'Scenario Simulator', desc: 'Test hypothetical business decisions before committing capital.' }
        ].map((item, idx) => (
          <motion.div variants={itemVariants} key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px' }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '50%' }}>{item.icon}</div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>{item.title}</div>
              <div style={{ color: 'var(--text-muted)' }}>{item.desc}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: 700, textAlign: 'center', lineHeight: 1.2 }}>
          "No CFO <br/><span style={{ color: '#10b981' }}>Salary</span> Required."
        </h2>
      </motion.div>
    </div>
  </div>
);

// Slide 4: Customer Relationships
export const RelationshipsSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Heart size={14} /> CUSTOMER RELATIONSHIPS</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Engagement & <span className="text-gradient">Retention</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
      {[
        { title: 'Automated Self-Service', desc: 'Self-serve sign-up and CSV upload. Instant dashboard generation with no sales calls required.' },
        { title: 'AI-Powered Assistance', desc: 'The Virtual CFO Chat acts as an always-available financial advisor, creating a personal relationship at zero marginal cost.' },
        { title: 'Proactive Push Notifications', desc: 'Automated alerts and weekly briefs create an engagement loop. The product comes to the user.' },
        { title: 'Data Moat', desc: 'Forecasts become more accurate as historical data accumulates, creating high switching costs.' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#38bdf8', marginBottom: '1rem' }}>{item.title}</h3>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 5: Channels
export const ChannelsSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Megaphone size={14} /> CHANNELS</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Go-To-Market <span className="text-gradient">Strategy</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
      {[
        { step: 'Acquisition', title: 'Product-Led Growth', desc: 'Free-tier with 7-day forecast. CSV upload drops time-to-value under 5 minutes.' },
        { step: 'Awareness', title: 'Content & SEO', desc: 'Targeting high-intent keywords: "cash flow forecasting tools" and "AI CFO software".' },
        { step: 'Distribution', title: 'App Marketplaces', desc: 'Listed directly on QuickBooks, Xero, and FreshBooks ecosystems.' },
        { step: 'Expansion', title: 'Strategic Partners', desc: 'Co-marketing with accounting firms and startup accelerators (B2B2B).' },
        { step: 'Referral', title: 'In-Product Virality', desc: 'Shareable PDF CFO briefs watermarked with "Powered by FinSight".' },
        { step: 'Conversion', title: 'Live Webinars', desc: 'Live "Cash Flow Stress Test" demos converting at 15-25%.' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '1.5rem', borderTop: '4px solid var(--accent-primary)' }}>
          <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{item.step}</div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>{item.title}</h3>
          <p style={{ fontSize: '1rem', color: '#ccc' }}>{item.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 6: Revenue Streams
export const RevenueSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Coins size={14} /> REVENUE STREAMS</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Monetization <span className="text-gradient">Model</span>
    </motion.h1>
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {[
          { plan: 'Starter', price: '$49/mo', desc: '7-day forecast, 1 user' },
          { plan: 'Growth', price: '$149/mo', desc: '90-day forecast, Scenarios, 5 users', highlight: true },
          { plan: 'Scale', price: '$349/mo', desc: 'Unlimited users, API access, White-label' }
        ].map((tier, idx) => (
          <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: tier.highlight ? '2px solid #10b981' : undefined }}>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: tier.highlight ? '#10b981' : '#fff' }}>{tier.plan}</div>
              <div style={{ color: 'var(--text-muted)' }}>{tier.desc}</div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{tier.price}</div>
          </motion.div>
        ))}
      </motion.div>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: '#fbbf24', marginBottom: '0.5rem' }}>Premium AI Credits</h3>
          <p style={{ color: 'var(--text-muted)' }}>Usage-based billing ($0.10/query) for power users treating AI as a daily advisor.</p>
        </motion.div>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: '#fbbf24', marginBottom: '0.5rem' }}>Partner Licensing</h3>
          <p style={{ color: 'var(--text-muted)' }}>B2B2B volume licensing ($99/seat) for Fractional CFO firms reselling to clients.</p>
        </motion.div>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', background: 'rgba(16, 185, 129, 0.1)' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, textAlign: 'center', color: '#10b981' }}>Target Unit Economics</div>
          <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>LTV:CAC Ratio &gt; 3:1<br/>Target CAC &lt; $270</div>
        </motion.div>
      </motion.div>
    </div>
  </div>
);

// Slide 7: Key Resources
export const ResourcesSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Cpu size={14} /> KEY RESOURCES</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Our Proprietary <span className="text-gradient">Moat</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2.5rem' }}>
        <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem', color: '#38bdf8' }}>Intellectual Resources</h3>
        <ul className="slide-bullets">
          <li className="bullet-item" style={{ marginBottom: '1rem' }}><strong>Forecasting Pipeline:</strong> TimeGPT + LangFlow integration creates a non-trivial AI orchestration chain.</li>
          <li className="bullet-item" style={{ marginBottom: '1rem' }}><strong>Context Envelopes:</strong> Token-optimized RAG architecture pushing data to LLMs with zero latency.</li>
          <li className="bullet-item"><strong>Simulation Engine:</strong> Deep financial domain modeling for alternate timelines.</li>
        </ul>
      </motion.div>
      <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', color: '#fbbf24' }}>Human Capital</h3>
          <p style={{ color: 'var(--text-muted)' }}>ML/AI Engineers for prompt tuning, Financial Domain Experts, and .NET/Angular Full-Stack Engineers.</p>
        </div>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', color: '#10b981' }}>Technical Infrastructure</h3>
          <p style={{ color: 'var(--text-muted)' }}>Multi-Tenant SQL Server isolation and Hangfire background processing for asynchronous AI batching.</p>
        </div>
      </motion.div>
    </motion.div>
  </div>
);

// Slide 8: Key Activities & Partners
export const ActivitiesPartnersSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Handshake size={14} /> ACTIVITIES & PARTNERS</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Execution & <span className="text-gradient">Ecosystem</span>
    </motion.h1>
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Activity color="#f43f5e"/> Key Activities</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div><strong style={{ color: '#fff' }}>AI Pipeline Operations:</strong> Maintaining the nightly Hangfire → TimeGPT → LangFlow loop.</div>
          <div><strong style={{ color: '#fff' }}>Model Accuracy:</strong> Continuously tracking Mean Absolute Percentage Error (MAPE) against actuals.</div>
          <div><strong style={{ color: '#fff' }}>Data Ingestion Expansion:</strong> Building direct APIs to QuickBooks, Xero, and Plaid.</div>
          <div><strong style={{ color: '#fff' }}>Security & Compliance:</strong> Maintaining tenant isolation and pursuing SOC 2 Type II.</div>
        </div>
      </motion.div>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Handshake color="#38bdf8"/> Key Partners</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div><strong style={{ color: '#38bdf8' }}>Nixtla:</strong> Core TimeGPT forecasting engine.</div>
          <div><strong style={{ color: '#38bdf8' }}>Anthropic & Groq:</strong> LLM providers for natural language generation.</div>
          <div><strong style={{ color: '#38bdf8' }}>Langflow:</strong> Agentic workflow orchestration.</div>
          <div><strong style={{ color: '#38bdf8' }}>Microsoft Azure:</strong> Cloud infrastructure & managed SQL.</div>
          <div><strong style={{ color: '#38bdf8' }}>Intuit / Xero:</strong> Accounting software ecosystem APIs.</div>
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 9: Cost Structure
export const CostStructureSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Receipt size={14} /> COST STRUCTURE</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Unit <span className="text-gradient">Economics</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid #f43f5e' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>AI API Costs (20-30%)</h3>
          <p style={{ color: 'var(--text-muted)' }}>The single largest variable cost. Managed via strict prompt token optimization and batch forecasting.</p>
        </motion.div>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid #fbbf24' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Cloud Infrastructure (10-15%)</h3>
          <p style={{ color: 'var(--text-muted)' }}>Azure App Service, SQL Server, blob storage. Scales well with multi-tenant density.</p>
        </motion.div>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid #38bdf8' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Customer Acquisition (10-15%)</h3>
          <p style={{ color: 'var(--text-muted)' }}>Content marketing, SEO, paid ads targeting cash flow management.</p>
        </motion.div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid #10b981' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Engineering Salaries (35-45%)</h3>
          <p style={{ color: 'var(--text-muted)' }}>Lean team: 2 full-stack, 1 ML/AI, 1 finance domain expert. Largest fixed cost.</p>
        </motion.div>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: '#a855f7' }}>Optimization Levers</h3>
          <ul style={{ marginLeft: '1.5rem', color: 'var(--text-muted)' }}>
            <li style={{ marginBottom: '0.5rem' }}>Context envelopes reduce LLM tokens by 60%.</li>
            <li style={{ marginBottom: '0.5rem' }}>Daily Aggregations save DB compute.</li>
            <li>Off-peak Hangfire batching amortizes TimeGPT costs.</li>
          </ul>
        </motion.div>
      </div>
    </motion.div>
  </div>
);

// Slide 10: The Grand Canvas
export const GrandCanvasSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1400px', width: '100%', height: '100%', padding: '0 2rem' }}>
    <motion.h1 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="slide-title" 
      style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}
    >
      The <span className="text-gradient">Business Model Canvas</span>
    </motion.h1>
    
    <motion.div 
      variants={staggerContainer} 
      initial="hidden" 
      animate="visible"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(10, 1fr)',
        gridTemplateRows: 'repeat(3, 1fr) 1fr',
        gap: '0.75rem',
        height: 'calc(100% - 100px)',
        width: '100%'
      }}
    >
      {/* Key Partners */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '1 / 3', gridRow: '1 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #38bdf8' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Handshake size={16}/> Key Partners</h3>
        <ul style={{ fontSize: '0.85rem', color: '#ccc', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Nixtla (TimeGPT)</li>
          <li>Anthropic / Groq</li>
          <li>Langflow</li>
          <li>Microsoft Azure</li>
          <li>QuickBooks / Xero</li>
          <li>Fractional CFO Firms</li>
        </ul>
      </motion.div>

      {/* Key Activities */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '3 / 5', gridRow: '1 / 3', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #fbbf24' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Activity size={16}/> Key Activities</h3>
        <ul style={{ fontSize: '0.85rem', color: '#ccc', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>AI Pipeline Ops (Hangfire)</li>
          <li>Model Accuracy Tracking</li>
          <li>API Integration Builds</li>
          <li>SOC 2 Compliance</li>
        </ul>
      </motion.div>

      {/* Key Resources */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '3 / 5', gridRow: '3 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #a855f7' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#a855f7', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Cpu size={16}/> Key Resources</h3>
        <ul style={{ fontSize: '0.85rem', color: '#ccc', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Proprietary Forecast Pipeline</li>
          <li>Context Envelope IP</li>
          <li>ML & Full-Stack Engineers</li>
        </ul>
      </motion.div>

      {/* Value Proposition */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '5 / 7', gridRow: '1 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #10b981', background: 'rgba(16, 185, 129, 0.05)' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Target size={16}/> Value Proposition</h3>
        <p style={{ fontSize: '1rem', fontWeight: 600, fontStyle: 'italic', color: '#fff' }}>"See the future before it happens — no CFO salary required."</p>
        <ul style={{ fontSize: '0.85rem', color: '#ccc', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>90-Day AI Forecasting</li>
          <li>Proactive Risk Alerts</li>
          <li>Natural Language CFO Chat</li>
          <li>What-If Scenario Simulator</li>
          <li>Automated CFO Briefs</li>
        </ul>
      </motion.div>

      {/* Customer Relationships */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '7 / 9', gridRow: '1 / 3', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #f43f5e' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f43f5e', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Heart size={16}/> Cust. Relationships</h3>
        <ul style={{ fontSize: '0.85rem', color: '#ccc', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Automated Self-Service</li>
          <li>AI-Powered Assistance</li>
          <li>Proactive Push Alerts</li>
          <li>Data Moat (Lock-in)</li>
        </ul>
      </motion.div>

      {/* Channels */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '7 / 9', gridRow: '3 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #38bdf8' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Megaphone size={16}/> Channels</h3>
        <ul style={{ fontSize: '0.85rem', color: '#ccc', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Product-Led Growth (PLG)</li>
          <li>SEO / Content</li>
          <li>App Marketplaces</li>
        </ul>
      </motion.div>

      {/* Customer Segments */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '9 / 11', gridRow: '1 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #fbbf24' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Users size={16}/> Cust. Segments</h3>
        <ul style={{ fontSize: '0.85rem', color: '#ccc', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <li><strong>Primary:</strong> SME Owners ($500K-$50M rev)</li>
          <li><strong>Secondary:</strong> SME Accountants</li>
          <li><strong>Tertiary:</strong> Fractional CFOs</li>
          <li><strong>Future:</strong> Startup Accelerators</li>
        </ul>
      </motion.div>

      {/* Cost Structure */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '1 / 6', gridRow: '4 / 5', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '4px solid #ef4444' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Receipt size={16}/> Cost Structure</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#ccc', marginTop: '0.5rem' }}>
          <span><strong>20-30%</strong> AI APIs (Variable)</span>
          <span><strong>10-15%</strong> Cloud Infra</span>
          <span><strong>35-45%</strong> Salaries</span>
          <span><strong>10-15%</strong> CAC</span>
        </div>
      </motion.div>

      {/* Revenue Streams */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '6 / 11', gridRow: '4 / 5', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '4px solid #10b981' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Coins size={16}/> Revenue Streams</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#ccc', marginTop: '0.5rem' }}>
          <span><strong>$49-$349/mo</strong> SaaS Subs</span>
          <span><strong>$99/seat</strong> Partner B2B</span>
          <span><strong>$0.10/q</strong> AI Credits</span>
          <span><strong>+$29/mo</strong> CFO Briefs</span>
        </div>
      </motion.div>
    </motion.div>
  </div>
);
