import { motion } from 'framer-motion';
import { LayoutList, FileSpreadsheet, Users, Download, ArrowRight, ShieldCheck, Briefcase } from 'lucide-react';
import { itemVariants, staggerContainer } from './SlideUtils';

// Slide 8: Transaction Viewer (Nancy)
export const TransactionViewerSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <LayoutList size={14} /> 08 - TRANSACTION VIEWER
    </div>
    <div className="slide-section-name">SPEAKER: NANCY</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Centralized <span className="text-gradient">Transaction</span> Visibility
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', justifyContent: 'center' }}>
        <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>
          FinSight provides complete visibility into every business transaction by consolidating bank statements and invoices into a structured ledger.
        </motion.p>
        <ul className="slide-bullets" style={{ fontSize: '1.2rem' }}>
          <motion.li variants={itemVariants} className="bullet-item">Automated intelligent categorization</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Advanced cost classification</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Complete, immutable audit history</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Unified financial dashboard</motion.li>
        </ul>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', background: 'rgba(255,255,255,0.02)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <div>Description</div>
          <div>Category</div>
          <div style={{ textAlign: 'right' }}>Amount</div>
        </div>
        {[
          { desc: 'AWS Cloud Services', cat: 'Software', amt: '-$1,240.00', color: '#f43f5e' },
          { desc: 'Client Payment - Acme Corp', cat: 'Revenue', amt: '+$8,500.00', color: '#10b981' },
          { desc: 'Stripe Processing Fee', cat: 'Fees', amt: '-$245.50', color: '#f43f5e' },
          { desc: 'WeWork Office Rent', cat: 'Operations', amt: '-$4,500.00', color: '#f43f5e' }
        ].map((row, idx) => (
          <motion.div variants={itemVariants} key={idx} style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', alignItems: 'center', fontSize: '0.95rem' }}>
            <div style={{ fontWeight: 500 }}>{row.desc}</div>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.75rem', borderRadius: '999px', display: 'inline-block', width: 'fit-content', fontSize: '0.75rem' }}>{row.cat}</div>
            <div style={{ textAlign: 'right', fontWeight: 600, color: row.color }}>{row.amt}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </div>
);

// Slide 9: CSV Import (Nancy)
export const CSVImportSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <FileSpreadsheet size={14} /> 09 - CSV DATA IMPORT
    </div>
    <div className="slide-section-name">SPEAKER: NANCY</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Frictionless <span className="text-gradient">Data Collection</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
        <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>
          Streamline financial data collection by uploading transactions and invoice records directly from CSV files.
        </motion.p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          {[
            'Eliminates manual entry entirely',
            'Automatically extracts and categorizes records',
            'Synchronizes information across the platform',
            'Ensures speed, consistency, and absolute accuracy'
          ].map((text, idx) => (
            <motion.div variants={itemVariants} key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
              <div style={{ background: 'var(--accent-primary)', borderRadius: '50%', width: '8px', height: '8px' }} />
              <div style={{ fontSize: '1.1rem' }}>{text}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
        <motion.div variants={itemVariants} style={{ border: '2px dashed rgba(56, 189, 248, 0.4)', borderRadius: '16px', padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', background: 'rgba(56, 189, 248, 0.05)', width: '80%' }}>
          <Download size={48} color="var(--accent-primary)" />
          <div style={{ fontWeight: 600, fontSize: '1.2rem' }}>Drag & Drop CSV Files</div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Bank statements & invoices</div>
        </motion.div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
          <motion.div variants={itemVariants}><FileSpreadsheet size={24} /></motion.div>
          <motion.div variants={itemVariants}><ArrowRight size={20} /></motion.div>
          <motion.div variants={itemVariants}><LayoutList size={24} color="var(--accent-secondary)" /></motion.div>
        </div>
        
        <motion.div variants={itemVariants} style={{ fontSize: '0.9rem', color: '#10b981', fontWeight: 600, background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem 1rem', borderRadius: '999px' }}>
          1,420 rows successfully processed
        </motion.div>
      </motion.div>
    </div>
  </div>
);

// Slide 10: Owner & Accountant Collaboration (Nancy)
export const CollaborationSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Users size={14} /> 10 - COLLABORATION
    </div>
    <div className="slide-section-name">SPEAKER: NANCY</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Owner & Accountant <span className="text-gradient">Synergy</span>
    </motion.h1>
    
    <motion.p variants={staggerContainer} initial="hidden" animate="visible" style={{ fontSize: '1.4rem', lineHeight: 1.6, textAlign: 'center', maxWidth: '900px', margin: '0 auto 4rem auto', color: 'var(--text-muted)' }}>
      FinSight is designed for modern SMEs, providing secure, role-based collaboration to ensure both operational efficiency and financial security.
    </motion.p>
    
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      <motion.div variants={itemVariants} className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem', borderTop: '4px solid #38bdf8' }}>
        <div style={{ background: 'rgba(56, 189, 248, 0.15)', padding: '1.5rem', borderRadius: '50%' }}>
          <Briefcase size={40} color="#38bdf8" />
        </div>
        <h3 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Business Owner</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Full strategic oversight, forecasting, scenario simulations, and ultimate approval authority.</p>
        <div style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck size={16} color="#10b981" /> ADMIN ACCESS
        </div>
      </motion.div>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem', borderTop: '4px solid #a855f7' }}>
        <div style={{ background: 'rgba(168, 85, 247, 0.15)', padding: '1.5rem', borderRadius: '50%' }}>
          <FileSpreadsheet size={40} color="#a855f7" />
        </div>
        <h3 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Accountant</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Focused ledger access, CSV imports, transaction categorization, and compliance reporting.</p>
        <div style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck size={16} color="#38bdf8" /> FINANCIAL ACCESS
        </div>
      </motion.div>
    </motion.div>
  </div>
);
