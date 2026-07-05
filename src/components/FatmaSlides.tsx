import { motion } from 'framer-motion';
import { Settings, Shield, Activity, Users, HelpCircle, MessageCircle, CheckCircle } from 'lucide-react';
import { itemVariants, staggerContainer } from './SlideUtils';

// Slide 11: Admin Dashboard (Fatma)
export const AdminDashboardSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <Settings size={14} /> 11 - ADMIN DASHBOARD
    </div>
    <div className="slide-section-name">SPEAKER: FATMA</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Complete Operational <span className="text-gradient">Oversight</span>
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', justifyContent: 'center' }}>
        <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>
          The Admin Dashboard provides complete operational oversight of the FinSight platform, ensuring security and efficient management.
        </motion.p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          {[
            { icon: <Users size={20} color="#38bdf8" />, text: 'Monitor user activity' },
            { icon: <Activity size={20} color="#10b981" />, text: 'Track company growth' },
            { icon: <Settings size={20} color="#a855f7" />, text: 'Platform performance' },
            { icon: <Shield size={20} color="#fbbf24" />, text: 'Maintain security' }
          ].map((item, idx) => (
            <motion.div variants={itemVariants} key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.1)', width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {item.icon}
              </div>
              <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{item.text}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '1rem' }}>SYSTEM STATUS</h4>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { label: 'Active Tenants', value: '2,450', load: '65%' },
            { label: 'API Requests/min', value: '14,200', load: '45%' },
            { label: 'Database Load', value: 'Healthy', load: '22%' }
          ].map((stat, idx) => (
            <motion.div variants={itemVariants} key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{stat.label}</span>
                <span style={{ fontWeight: 600 }}>{stat.value}</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: stat.load }} 
                  transition={{ duration: 1.5, delay: 0.5 + (idx * 0.2) }} 
                  style={{ height: '100%', background: 'linear-gradient(90deg, #38bdf8, #818cf8)', borderRadius: '999px' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

// Slide 12: Support Ticket System (Fatma)
export const SupportTicketSlide = () => (
  <div className="slide-content" style={{ maxWidth: '1200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div className="slide-badge">
      <HelpCircle size={14} /> 12 - SUPPORT SYSTEM
    </div>
    <div className="slide-section-name">SPEAKER: FATMA</div>
    
    <motion.h1 variants={itemVariants} className="slide-title" style={{ fontSize: '3.5rem', marginBottom: '3rem', marginTop: '2rem' }}>
      Integrated <span className="text-gradient">Support</span> Platform
    </motion.h1>
    
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
        <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>
          An integrated support platform that enables users to request assistance and report issues without leaving the application.
        </motion.p>
        <ul className="slide-bullets" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
          <motion.li variants={itemVariants} className="bullet-item">Direct communication with administrators</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">End-to-end ticket lifecycle tracking</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">Efficient issue resolution</motion.li>
          <motion.li variants={itemVariants} className="bullet-item">High-quality customer support experience</motion.li>
        </ul>
      </motion.div>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
        <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 600 }}>TICKET LIFECYCLE</h4>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          {[
            { icon: <HelpCircle size={20} />, title: 'Ticket Created', desc: 'User reports an issue in-app', color: '#38bdf8' },
            { icon: <MessageCircle size={20} />, title: 'In Progress', desc: 'Admin investigates & communicates', color: '#fbbf24' },
            { icon: <CheckCircle size={20} />, title: 'Resolved', desc: 'Issue fixed and verified', color: '#10b981' }
          ].map((step, idx) => (
            <motion.div variants={itemVariants} key={idx} style={{ display: 'flex', gap: '1.5rem', position: 'relative' }}>
              {idx < 2 && (
                <div style={{ position: 'absolute', left: '24px', top: '48px', bottom: '-24px', width: '2px', background: 'rgba(255,255,255,0.1)' }} />
              )}
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: `${step.color}20`, color: step.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: `1px solid ${step.color}40`, zIndex: 1 }}>
                {step.icon}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: step.color }}>{step.title}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{step.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);
