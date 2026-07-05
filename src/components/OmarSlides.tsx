import { motion } from 'framer-motion';
import { Quote, BookOpen, AlertTriangle } from 'lucide-react';
import { itemVariants, staggerContainer } from './SlideUtils';

// Slide 1: Hook Anecdote (Omar)
export const HookSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <div className="slide-badge">
      <Quote size={14} /> 01 - INTRODUCTION
    </div>
    <div className="slide-section-name">SPEAKER: OMAR</div>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ textAlign: 'center' }}>
      <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
        <div style={{ background: 'rgba(56, 189, 248, 0.15)', color: 'var(--accent-primary)', padding: '1rem', borderRadius: '50%' }}>
          <Quote size={40} />
        </div>
      </motion.div>
      <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '4rem', marginBottom: '2rem' }}>
        The True Cost of <span className="text-gradient">Financial Blindness</span>
      </motion.h1>
      <motion.p variants={itemVariants} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
        Imagine navigating a ship through a storm without a compass. For many SMEs, running a business without clear, real-time financial data feels exactly like that.
      </motion.p>
    </motion.div>
  </div>
);

// Slide 2: The Study (Omar)
export const StudySlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <BookOpen size={14} /> 02 - THE STUDY
    </div>
    <div className="slide-section-name">SPEAKER: OMAR</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      What the <span className="text-gradient">Data</span> Tells Us
    </motion.h1>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
      {[
        { stat: '82%', desc: 'of small businesses fail due to poor cash flow management.' },
        { stat: '68%', desc: 'of owners lack visibility into real-time financial health.' },
        { stat: '40hrs', desc: 'wasted monthly on manual data entry and reconciliation.' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '4.5rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '1rem', lineHeight: 1 }}>{item.stat}</div>
          <div style={{ fontSize: '1.2rem', color: 'var(--text-muted)', fontWeight: 500 }}>{item.desc}</div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 3: The Problem (Omar)
export const ProblemSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <AlertTriangle size={14} /> 03 - THE PROBLEM
    </div>
    <div className="slide-section-name">SPEAKER: OMAR</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      The Core <span className="text-gradient">Problem</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', border: '1px solid rgba(244, 63, 94, 0.2)', background: 'rgba(244, 63, 94, 0.05)' }}>
        <h3 style={{ fontSize: '1.5rem', color: '#f43f5e', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <AlertTriangle size={24} /> Existing Challenges
        </h3>
        <ul className="slide-bullets" style={{ fontSize: '1.2rem' }}>
          <motion.li variants={itemVariants} className="bullet-item">Scattered data across multiple platforms</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Manual data entry prone to human error</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Reactive instead of proactive decision making</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Lack of actionable insights for growth</motion.li>
        </ul>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%' }}>
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <BookOpen size={24} /> The Consequence
        </h3>
        <ul className="slide-bullets" style={{ fontSize: '1.2rem' }}>
          <motion.li variants={itemVariants} className="bullet-item">Missed business opportunities</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Strained relationships with accountants</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Inability to forecast cash shortages</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Stagnant business growth</motion.li>
        </ul>
      </motion.div>
    </div>
  </div>
);
