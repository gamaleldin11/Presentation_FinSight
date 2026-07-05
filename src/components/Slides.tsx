import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Activity, BrainCircuit, BarChart3, LayoutDashboard, Target, CheckCircle2, AlertTriangle, Lightbulb, ArrowDown, Database, Server, Code, Bot, Bell, MessageSquare, Briefcase, Calculator, Users, LineChart, Rocket, FlaskConical, Wand2, Play, Sparkles } from 'lucide-react';

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: 'spring', stiffness: 300, damping: 24 }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
  }
};

// Slide 1: Title Slide (AI-POWERED FINANCIAL INTELLIGENCE)
export const TitleSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', alignItems: 'center' }}>
    <div className="slide-badge">
      <Activity size={14} /> AI-POWERED FINANCIAL INTELLIGENCE
    </div>
    <div className="slide-section-name">TITLE</div>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <motion.h1 className="slide-title text-gradient" variants={itemVariants} style={{ fontSize: '5rem', marginBottom: '0.5rem' }}>
          FinSight
        </motion.h1>
        <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '80%' }}>
          Turning scattered financial data into intelligent business decisions — with forecasting, simulation and an AI assistant.
        </motion.p>
        
        <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          {['Dashboard', 'AI Forecasting', 'AI Assistant', 'Scenario Simulator', 'Smart Notifications'].map(badge => (
            <span key={badge} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.85rem' }}>
              {badge}
            </span>
          ))}
        </motion.div>
        
        <motion.div variants={itemVariants} style={{ display: 'flex', gap: '2rem', marginTop: '4rem', fontSize: '0.9rem', fontWeight: 600 }}>
          <span>Your Name</span>
          <span>Graduation / Internship</span>
          <span>2026</span>
        </motion.div>
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ height: '400px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Placeholder for the Graph graphic in the screenshot */}
        <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 'bold' }}>
          ↗ +24.8%
        </div>
        <svg viewBox="0 0 400 300" style={{ width: '100%', height: '100%' }}>
          <path d="M 50 250 C 100 150, 150 200, 200 100 S 300 150, 350 50" fill="none" stroke="var(--accent-primary)" strokeWidth="6" strokeLinecap="round" />
          <circle cx="200" cy="100" r="8" fill="var(--accent-primary)" />
          <circle cx="350" cy="50" r="8" fill="var(--accent-primary)" />
          <circle cx="125" cy="175" r="8" fill="var(--accent-primary)" />
        </svg>
        <div style={{ position: 'absolute', bottom: '-1rem', left: '2rem', background: '#1e1e2d', padding: '0.5rem 1rem', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.85rem', border: '1px solid var(--border-color)' }}>
          <BrainCircuit size={14} color="var(--accent-secondary)" /> AI online
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 2: Table of Contents
export const TocSlide = () => {
  const items = [
    'Introduction', 'Problem Statement', 'Project Objectives', 
    'System Architecture', 'Dashboard', 'AI Forecasting', 
    'AI Assistant', 'Scenario Simulator', 'Notifications', 
    'Technology Stack', 'Future Work', 'Conclusion'
  ];
  return (
    <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="slide-badge">
        <Activity size={14} /> ROADMAP
      </div>
      <div className="slide-section-name">AGENDA</div>
      
      <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
        Table of <span className="text-gradient">Contents</span>
      </motion.h1>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        {items.map((item, idx) => (
          <motion.div key={item} variants={itemVariants} className="glass-card" style={{ padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '0.9rem', opacity: 0.8 }}>
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span style={{ fontWeight: 500 }}>{item}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

// Slide 3: Introduction
export const IntroSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Activity size={14} /> 01 - INTRODUCTION
    </div>
    <div className="slide-section-name">INTRODUCTION</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '1rem', marginTop: '2rem' }}>
      What is <span className="text-gradient">FinSight?</span>
    </motion.h1>
    <motion.p variants={itemVariants} style={{ color: 'var(--text-muted)', maxWidth: '600px', fontSize: '1.1rem', marginBottom: '3rem' }}>
      An intelligent financial analytics platform that combines four disciplines to help organizations make smarter financial decisions.
    </motion.p>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', height: '100%' }}>
        {[
          { icon: <BarChart3 color="var(--accent-primary)"/>, title: 'Business Intelligence' },
          { icon: <BrainCircuit color="var(--accent-primary)"/>, title: 'Artificial Intelligence' },
          { icon: <Activity color="var(--accent-primary)"/>, title: 'Predictive Analytics' },
          { icon: <LayoutDashboard color="var(--accent-primary)"/>, title: 'Interactive Dashboards' }
        ].map((card, idx) => (
          <motion.div key={idx} variants={itemVariants} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center' }}>
            {card.icon}
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{card.title}</h3>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600 }}>KEY BENEFITS</h4>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', listStyle: 'none' }}>
          {['Real-time insights', 'AI-powered forecasting', 'Intelligent chatbot', 'Scenario simulation', 'Smart notifications'].map((benefit, idx) => (
            <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1rem' }}>
              <CheckCircle2 size={18} color="var(--accent-primary)" /> {benefit}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </div>
);

// Slide 4: Problem Statement
export const ProblemSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Activity size={14} /> 02 - PROBLEM STATEMENT
    </div>
    <div className="slide-section-name">PROBLEM STATEMENT</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Existing <span className="text-gradient">Challenges</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%' }}>
        <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
          <AlertTriangle size={14} /> BUSINESSES STRUGGLE WITH
        </h4>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', listStyle: 'none' }}>
          {['Scattered financial information', 'Manual reporting', 'Difficult forecasting', 'Lack of proactive alerts', 'Limited decision support'].map((item, idx) => (
            <motion.li variants={itemVariants} key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fbbf24' }} /> {item}
            </motion.li>
          ))}
        </ul>
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ height: '100%' }}>
        <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
          <Lightbulb size={14} /> OUR SOLUTION
        </h4>
        <p style={{ fontSize: '1.25rem', lineHeight: '1.6', marginBottom: '2rem' }}>
          FinSight centralizes financial data and uses AI to deliver predictions, insights and recommendations — in one calm, intelligent surface.
        </p>
        <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 size={14} /> Unified · Predictive · Proactive
        </span>
      </motion.div>
    </div>
  </div>
);

// Slide 5: Project Objectives
export const ObjectivesSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Target size={14} /> 03 - PROJECT OBJECTIVES
    </div>
    <div className="slide-section-name">OBJECTIVES</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      What we set out to <span className="text-gradient">build</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
        {[
          'Build an interactive financial dashboard',
          'Predict future revenue and expenses',
          'Allow natural language financial questions',
          'Simulate different business scenarios',
          'Notify users automatically'
        ].map((item, idx) => (
          <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ background: 'rgba(255,255,255,0.1)', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {idx + 1}
            </span>
            <span style={{ fontSize: '1.1rem' }}>{item}</span>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ height: '100%' }}>
        <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '2rem' }}>
          EXPECTED OUTCOMES
        </h4>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', listStyle: 'none' }}>
          {['Better financial planning', 'Faster decision making', 'Reduced manual analysis'].map((item, idx) => (
            <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem', fontWeight: 500 }}>
              <CheckCircle2 size={20} color="var(--accent-primary)" /> {item}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </div>
);

// Slide 6: Target Market
export const TargetMarketSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Target size={14} /> TARGET MARKET
    </div>
    <div className="slide-section-name">TARGET CUSTOMERS</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Who We <span className="text-gradient">Serve</span>
    </motion.h1>
    <motion.p variants={itemVariants} style={{ color: 'var(--text-muted)', maxWidth: '600px', fontSize: '1.1rem', marginBottom: '2rem', marginTop: '-2rem' }}>
      FinSight is built specifically for organizations that need CFO-level financial intelligence without hiring a full-time CFO.
    </motion.p>
    
    <div className="slide-layout-2col" style={{ alignItems: 'flex-start' }}>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '0.75rem', borderRadius: '12px' }}><Briefcase size={24} color="var(--accent-primary)"/></span>
          SME Owners & Founders
        </h3>
        
        <div>
          <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '1rem' }}>PROFILE</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none', paddingLeft: '0.5rem' }}>
            {['5-200 employees', '$500K-$50M annual revenue', 'Limited or no finance department', 'Growing businesses needing better cash visibility'].map((item, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem' }}>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-primary)' }} /> {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', fontWeight: 600, marginBottom: '1rem', marginTop: '1rem' }}>PAIN POINTS</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none', paddingLeft: '0.5rem' }}>
            {['Unexpected cash flow crises', 'Decisions based on intuition instead of data', 'No forecasting capability', 'Financial reports arrive too late', 'No dedicated CFO due to cost'].map((item, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem' }}>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#fbbf24' }} /> {item}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', flex: 1 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '0.5rem', borderRadius: '8px' }}><Calculator size={20} color="var(--accent-primary)"/></span>
            Accountants & Bookkeepers
          </h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', paddingLeft: '0.5rem', marginBottom: '1rem' }}>
            {['Internal finance staff', 'Accounting firms', 'Freelance accountants'].map((item, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-primary)' }} /> {item}
              </li>
            ))}
          </ul>
          <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', fontWeight: 600, marginBottom: '0.75rem' }}>PAIN POINTS</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', paddingLeft: '0.5rem', marginBottom: '1rem' }}>
            {['Spend most time on bookkeeping', 'Limited forecasting tools', 'Manual report generation', 'Repetitive reconciliation work'].map((item, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#fbbf24' }} /> {item}
              </li>
            ))}
          </ul>
          <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#10b981', fontWeight: 600, marginBottom: '0.75rem' }}>BENEFITS</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', paddingLeft: '0.5rem' }}>
            {['AI-generated forecasts', 'Automated executive reports', 'Intelligent anomaly detection', 'Faster client reporting'].map((item, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <CheckCircle2 size={12} color="#10b981" /> {item}
              </li>
            ))}
          </ul>
        </motion.div>
        
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', flex: 1 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '0.5rem', borderRadius: '8px' }}><Users size={20} color="var(--accent-primary)"/></span>
            Fractional CFO Firms
          </h3>
          <span style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#a78bfa', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600, marginBottom: '1rem', display: 'inline-block' }}>
            One dashboard. Unlimited client companies.
          </span>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', paddingLeft: '0.5rem', marginBottom: '1rem' }}>
            {['CFO consultancies', 'Financial advisory firms', 'Multi-client finance teams'].map((item, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-primary)' }} /> {item}
              </li>
            ))}
          </ul>
          <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', fontWeight: 600, marginBottom: '0.75rem' }}>PAIN POINTS</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', paddingLeft: '0.5rem' }}>
            {['Hard to scale advisory services', 'Manual report preparation', 'Limited visibility across clients'].map((item, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#fbbf24' }} /> {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </div>
  </div>
);

// Slide 7: System Architecture
export const SystemArchitectureSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Server size={14} /> 04 - SYSTEM ARCHITECTURE
    </div>
    <div className="slide-section-name">ARCHITECTURE</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      How it all <span className="text-gradient">connects</span>
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      {[
        { label: 'Angular Frontend', icon: <LayoutDashboard size={18}/>, num: 'L1' },
        { label: 'ASP.NET Core Backend', icon: <Code size={18}/>, num: 'L2' },
        { label: 'SQL Server Database', icon: <Database size={18}/>, num: 'L3' },
        { label: 'Python AI Service', icon: <BrainCircuit size={18}/>, num: 'L4' },
        { label: 'Forecasting Model', icon: <LineChart size={18}/>, num: 'L5' },
        { label: 'Langflow AI Assistant', icon: <Bot size={18}/>, num: 'L6' },
        { label: 'Smart Notifications', icon: <Bell size={18}/>, num: 'L7' }
      ].map((block, idx) => (
        <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '600px' }}>
          <motion.div variants={itemVariants} className="glass-card" style={{ width: '100%', padding: '1.25rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontWeight: 600, fontSize: '1.1rem' }}>
              <span style={{ background: 'rgba(56, 189, 248, 0.1)', color: 'var(--accent-primary)', padding: '0.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {block.icon}
              </span>
              {block.label}
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{block.num}</span>
          </motion.div>
          {idx < 6 && (
            <motion.div variants={itemVariants} style={{ padding: '0.75rem 0', color: 'var(--accent-primary)' }}>
              <ArrowDown size={20} />
            </motion.div>
          )}
        </div>
      ))}
    </motion.div>
  </div>
);

// Slide 8: Interactive Dashboard
export const InteractiveDashboardSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <LayoutDashboard size={14} /> 05 - DASHBOARD
    </div>
    <div className="slide-section-name">DASHBOARD</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Interactive <span className="text-gradient">Dashboard</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <motion.div variants={itemVariants} className="glass-card">
          <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '1rem' }}>FEATURES</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {['Revenue overview', 'Expense analysis', 'Cash flow', 'KPIs', 'Charts', 'Filters', 'Real-time stats'].map(tag => (
              <span key={tag} style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56,189,248,0.2)', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.85rem' }}>
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="glass-card">
          <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#10b981', fontWeight: 600, marginBottom: '1rem' }}>BENEFITS</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', listStyle: 'none' }}>
            {['Quick business overview', 'Data-driven insights', 'Easy visualization'].map((item, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.05rem', fontWeight: 500 }}>
                <CheckCircle2 size={18} color="#10b981" /> {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ height: '500px', display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Revenue</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>$1.24M</div>
          </div>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 'bold' }}>
            ↗ +18.2%
          </div>
        </div>
        
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '1rem', marginBottom: '2rem' }}>
          {[40, 60, 30, 80, 50, 90, 45].map((h, i) => (
            <motion.div 
              key={i} 
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.5 + (i * 0.1), type: 'spring' }}
              style={{ flex: 1, background: 'linear-gradient(to top, var(--accent-primary), #d8b4fe)', borderRadius: '4px 4px 0 0' }}
            />
          ))}
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {[
            { l: 'KPI', v: '92%' },
            { l: 'CASH', v: '$420k' },
            { l: 'MARGIN', v: '27%' }
          ].map((k, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{k.l}</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{k.v}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 9: AI Forecasting
export const AIForecastingSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <LineChart size={14} /> 06 - AI FORECASTING
    </div>
    <div className="slide-section-name">AI FORECASTING</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Predicting what <span className="text-gradient">comes next</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', position: 'relative' }}>
        <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '1.5rem' }}>PREDICTS</h4>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '4rem' }}>
          {['Revenue', 'Expenses', 'Profit', 'Cash flow'].map(item => (
            <motion.div variants={itemVariants} key={item} style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '8px', textAlign: 'center', fontWeight: 600 }}>
              {item}
            </motion.div>
          ))}
        </div>
        
        <div style={{ position: 'absolute', right: '2rem', top: '50%', fontSize: '0.75rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '20px', height: '2px', background: 'var(--accent-primary)' }}/> forecast
        </div>
        
        <div style={{ width: '100%', height: '150px', position: 'relative' }}>
          <svg viewBox="0 0 400 150" style={{ width: '100%', height: '100%' }}>
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
              d="M 20 100 L 70 80 L 120 85 L 170 50 L 220 55 L 270 30 L 320 20" 
              fill="none" stroke="#a855f7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" 
            />
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 2, ease: "easeInOut" }}
              d="M 270 30 L 320 20" 
              fill="none" stroke="var(--accent-primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" 
            />
          </svg>
        </div>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%' }}>
        <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '2rem' }}>AI PROCESS</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {['Historical Data', 'Preprocessing', 'ML Model', 'Future Prediction', 'Visualization'].map((item, idx) => (
            <div key={idx}>
              <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.25rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1.5rem', fontWeight: 600 }}>
                <span style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#c084fc', width: '24px', height: '24px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
                  {idx + 1}
                </span>
                {item}
              </motion.div>
              {idx < 4 && (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '0.5rem 0', color: 'var(--accent-secondary)' }}>
                  <ArrowDown size={14} />
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 10: AI Assistant
export const AIAssistantSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Bot size={14} /> 07 - AI ASSISTANT
    </div>
    <div className="slide-section-name">AI ASSISTANT</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', marginTop: '2rem' }}>
      Chat with your <span className="text-gradient">finances</span>
    </motion.h1>
    <motion.p variants={itemVariants} style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem' }}>
      Natural language interface — ask anything, get instant insight from your data.
    </motion.p>
    
    <div className="slide-layout-2col">
      <motion.div variants={itemVariants} className="glass-card" style={{ alignSelf: 'flex-start' }}>
        <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '1rem' }}>TECHNOLOGIES</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {['LLM', 'Langflow', 'SQL Retrieval', 'Secure API'].map(tag => (
            <span key={tag} style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#c084fc', border: '1px solid rgba(139, 92, 246, 0.2)', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.85rem' }}>
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '500px', display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ background: 'var(--accent-primary)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={18} color="#000" />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>FinSight Assistant</div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ width: '6px', height: '6px', background: '#10b981', borderRadius: '50%' }}/> online
            </div>
          </div>
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem', overflow: 'hidden' }}>
          <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem 1.25rem', borderRadius: '12px 12px 12px 0', alignSelf: 'flex-start', maxWidth: '80%', fontSize: '0.95rem' }}>
            What was our highest revenue month?
          </motion.div>
          <motion.div variants={itemVariants} style={{ background: 'var(--accent-primary)', color: '#000', padding: '1rem 1.25rem', borderRadius: '12px 12px 0 12px', alignSelf: 'flex-end', maxWidth: '80%', fontSize: '0.95rem', fontWeight: 500 }}>
            Predict next month's profit.
          </motion.div>
          <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem 1.25rem', borderRadius: '12px 12px 12px 0', alignSelf: 'flex-start', maxWidth: '80%', fontSize: '0.95rem' }}>
            Show expense trends.
          </motion.div>
          <motion.div variants={itemVariants} style={{ background: 'var(--accent-primary)', color: '#000', padding: '1rem 1.25rem', borderRadius: '12px 12px 0 12px', alignSelf: 'flex-end', maxWidth: '80%', fontSize: '0.95rem', fontWeight: 500 }}>
            Compare yearly performance.
          </motion.div>
          <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem 1.25rem', borderRadius: '12px 12px 12px 0', alignSelf: 'flex-start', width: '60px', display: 'flex', justifyContent: 'center', gap: '4px' }}>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} style={{ width: '6px', height: '6px', background: 'var(--accent-primary)', borderRadius: '50%' }}/>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} style={{ width: '6px', height: '6px', background: 'var(--accent-primary)', borderRadius: '50%' }}/>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} style={{ width: '6px', height: '6px', background: 'var(--accent-primary)', borderRadius: '50%' }}/>
          </motion.div>
        </div>
        
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
          <MessageSquare size={18} />
          <span style={{ fontSize: '0.9rem' }}>Ask anything...</span>
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 11: Scenario Simulator
export const ScenarioSimulatorSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <FlaskConical size={14} /> 08 - SCENARIO SIMULATOR
    </div>
    <div className="slide-section-name">SCENARIO SIMULATOR</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Run <span className="text-gradient">what-if</span> on your business
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <Wand2 size={14} /> SIMULATE
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
          {['Increase marketing budget', 'Reduce expenses', 'Hire employees', 'Change sales growth', 'Modify operating costs'].map((item, idx) => (
            <motion.div variants={itemVariants} key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem 1.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 500, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s', border: '1px solid transparent', ':hover': { borderColor: 'rgba(255,255,255,0.1)' } } as React.CSSProperties}>
              <Wand2 size={16} color="var(--accent-secondary)" /> {item}
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', background: 'rgba(255,255,255,0.02)' }}>
        <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '2rem' }}>
          AI CALCULATES IMPACT
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {[
            { label: 'REVENUE', value: '+12.4%', color: '#10b981' },
            { label: 'PROFIT', value: '+8.1%', color: '#10b981' },
            { label: 'CASH FLOW', value: '-3.2%', color: '#f43f5e' },
            { label: 'ROI', value: '1.8x', color: 'var(--text-primary)' }
          ].map((metric, idx) => (
            <motion.div variants={itemVariants} key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-secondary)', fontWeight: 600, marginBottom: '0.75rem' }}>
                {metric.label}
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: metric.color }}>
                {metric.value}
              </div>
              <div style={{ position: 'absolute', right: '-10px', bottom: '-10px', width: '60px', height: '60px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.05)' }} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 12: Smart Notifications
export const SmartNotificationsSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Bell size={14} /> 09 - SMART NOTIFICATIONS
    </div>
    <div className="slide-section-name">NOTIFICATIONS</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Proactive <span className="text-gradient">alerts</span> not afterthoughts
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
        {[
          { title: 'Budget exceeded', desc: 'Auto-triggered when threshold breached', color: '#fbbf24' },
          { title: 'Revenue drop', desc: 'Auto-triggered when threshold breached', color: '#60a5fa' },
          { title: 'Expense spike', desc: 'Auto-triggered when threshold breached', color: '#f43f5e' },
          { title: 'Forecast risk', desc: 'Auto-triggered when threshold breached', color: '#a78bfa' },
          { title: 'Cash flow warning', desc: 'Auto-triggered when threshold breached', color: '#2dd4bf' }
        ].map((alert, idx) => (
          <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: `${alert.color}20`, color: alert.color, width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bell size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>{alert.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{alert.desc}</div>
              </div>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>now</div>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', background: 'rgba(255,255,255,0.02)' }}>
        <h4 style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#10b981', fontWeight: 600, marginBottom: '2rem' }}>
          WORKFLOW
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', height: '80%' }}>
          {['Forecast', 'Alert Generated', 'Email Notification', 'User Action'].map((step, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.25rem', borderRadius: '8px', width: '100%', textAlign: 'center', fontWeight: 500 }}>
                {step}
              </motion.div>
              {idx < 3 && (
                <motion.div variants={itemVariants} style={{ padding: '0.5rem 0', color: 'var(--accent-secondary)' }}>
                  <ArrowDown size={18} />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 13: Technology Stack
export const TechnologyStackSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Code size={14} /> 10 - TECHNOLOGY STACK
    </div>
    <div className="slide-section-name">TECH STACK</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Built with a <span className="text-gradient">modern stack</span>
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', gridTemplateRows: 'auto auto' }}>
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-secondary)', fontWeight: 600, marginBottom: '1.5rem' }}>FRONTEND</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <span style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.9rem', fontWeight: 500 }}>Angular</span>
        </div>
        <div style={{ position: 'absolute', right: '-20px', top: '10px', width: '80px', height: '80px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)' }} />
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-secondary)', fontWeight: 600, marginBottom: '1.5rem' }}>BACKEND</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <span style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.9rem', fontWeight: 500 }}>ASP.NET Core Web API</span>
        </div>
        <div style={{ position: 'absolute', right: '-20px', top: '10px', width: '80px', height: '80px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)' }} />
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#c084fc', fontWeight: 600, marginBottom: '1.5rem' }}>DATABASE</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <span style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#c084fc', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.9rem', fontWeight: 500 }}>SQL Server</span>
        </div>
        <div style={{ position: 'absolute', right: '-20px', top: '10px', width: '80px', height: '80px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)' }} />
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden', gridColumn: '1 / 2' }}>
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', fontWeight: 600, marginBottom: '1.5rem' }}>AI</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {['Python', 'Machine Learning', 'LLM', 'Langflow'].map(tag => (
            <span key={tag} style={{ background: 'rgba(251, 191, 36, 0.15)', color: '#fbbf24', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.9rem', fontWeight: 500 }}>{tag}</span>
          ))}
        </div>
        <div style={{ position: 'absolute', right: '-20px', top: '10px', width: '80px', height: '80px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)' }} />
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden', gridColumn: '2 / 3' }}>
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#10b981', fontWeight: 600, marginBottom: '1.5rem' }}>AUTHENTICATION</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {['JWT', 'Cookies'].map(tag => (
            <span key={tag} style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.9rem', fontWeight: 500 }}>{tag}</span>
          ))}
        </div>
        <div style={{ position: 'absolute', right: '-20px', top: '10px', width: '80px', height: '80px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)' }} />
      </motion.div>
    </motion.div>
  </div>
);

// Slide 14: Future Work
export const FutureWorkSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Rocket size={14} /> 11 - FUTURE WORK
    </div>
    <div className="slide-section-name">FUTURE WORK</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Where FinSight goes <span className="text-gradient">next</span>
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
      {[
        { id: '01', title: 'More AI models' },
        { id: '02', title: 'Voice assistant' },
        { id: '03', title: 'Mobile application' },
        { id: '04', title: 'Multi-company support' },
        { id: '05', title: 'Power BI integration' },
        { id: '06', title: 'Live financial streaming' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(56, 189, 248, 0.15)', color: 'var(--accent-primary)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Rocket size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.25rem' }}>V NEXT · {item.id}</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{item.title}</div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 15: Conclusion
export const ConclusionSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <CheckCircle2 size={14} /> 12 - CONCLUSION
    </div>
    <div className="slide-section-name">CONCLUSION</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      What we <span className="text-gradient">achieved</span>
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
      {[
        { icon: <BarChart3 size={20} />, title: 'Interactive Dashboard' },
        { icon: <LineChart size={20} />, title: 'AI Forecasting' },
        { icon: <Bot size={20} />, title: 'AI Assistant' },
        { icon: <FlaskConical size={20} />, title: 'Scenario Simulator' },
        { icon: <Bell size={20} />, title: 'Smart Notifications' },
        { icon: <Database size={20} />, title: 'Secure Architecture' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.75rem', borderRadius: '12px' }}>
            {item.icon}
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 600 }}>{item.title}</div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 16: Live Demonstration
export const LiveDemonstrationSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Play size={14} /> 13 - DEMO
    </div>
    <div className="slide-section-name">DEMO</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '1rem', marginTop: '2rem' }}>
      Live <span className="text-gradient">Demonstration</span>
    </motion.h1>
    <motion.p variants={itemVariants} style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '4rem' }}>
      Follow the full flow end-to-end.
    </motion.p>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', flex: 1, alignItems: 'center' }}>
      {[
        { step: '01', title: 'Login' },
        { step: '02', title: 'Dashboard' },
        { step: '03', title: 'Forecast' },
        { step: '04', title: 'Ask AI Assistant' },
        { step: '05', title: 'Run Scenario' },
        { step: '06', title: 'Receive Notification' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', transition: 'all 0.2s', border: '1px solid transparent', ':hover': { borderColor: 'rgba(56, 189, 248, 0.3)', background: 'rgba(255,255,255,0.05)' } } as React.CSSProperties}>
          <div>
            <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.5rem' }}>STEP {item.step}</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{item.title}</div>
          </div>
          <div style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Play size={16} fill="currentColor" />
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 17: Thank You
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
      
      <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
        Questions?
      </motion.p>
      
      <motion.div variants={itemVariants} style={{ marginTop: '2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.75rem 1.5rem', borderRadius: '999px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Sparkles size={14} color="var(--accent-primary)" />
        <span style={{ fontWeight: 600 }}>FinSight</span>
        <span style={{ color: 'var(--text-muted)' }}>· AI-Powered Financial Intelligence</span>
      </motion.div>
      
    </motion.div>
  </div>
);
