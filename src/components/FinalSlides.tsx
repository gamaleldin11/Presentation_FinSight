import { motion } from 'framer-motion';
import {
  BarChart, Bell, FileText, Upload, Users, ShieldCheck, Activity, Target, MessageSquare, Handshake,
  TrendingUp, Clock, Settings, Building, AlertTriangle, Zap, Coins, Search, LayoutDashboard
} from 'lucide-react';
import { itemVariants, staggerContainer } from './SlideUtils';

// Slide 1: Hook Anecdote
export const HookSlide = () => (
  <div className="slide-content" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', height: '100%' }}>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
      <motion.div variants={itemVariants} style={{ background: 'rgba(2, 132, 199, 0.1)', padding: '1.5rem', borderRadius: '50%' }}>
        <AlertTriangle size={64} color="#0284c7" />
      </motion.div>
      <motion.h1 variants={itemVariants} className="slide-title">
        The Hidden <span className="text-gradient">Crisis</span>
      </motion.h1>
      <motion.p variants={itemVariants} style={{ fontSize: '1.75rem', color: 'var(--text-muted)', maxWidth: '800px', lineHeight: 1.5 }}>
        A thriving business abruptly closes its doors. Not from lack of sales, but because they ran out of cash before payday.
      </motion.p>
    </motion.div>
  </div>
);

// Slide 2: The Study
export const StudySlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Search size={14} /> THE DATA</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '1rem' }}>
      Why Do SMEs <span className="text-gradient">Fail?</span>
    </motion.h1>
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 2rem' }}>
        <motion.h2 variants={itemVariants} style={{ fontSize: '8rem', fontWeight: 800, color: '#ef4444', lineHeight: 1 }}>
          82%
        </motion.h2>
      </motion.div>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <motion.div variants={itemVariants} style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.4 }}>
          Of small business failures stem from <span style={{ color: '#ef4444' }}>cash flow crises</span> they didn't see coming.
        </motion.div>
        <motion.div variants={itemVariants} style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
          Decisions are made on gut feeling, not data.
        </motion.div>
      </motion.div>
    </div>
  </div>
);

// Slide 3: The Problem
export const ProblemSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><FileText size={14} /> THE STATUS QUO</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Traditional Accounting is <span className="text-gradient">Backward-Looking</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
      {[
        { title: 'Reactive', desc: 'Bookkeeping only tells you what happened last month, not what happens next week.' },
        { title: 'Manual', desc: 'Accountants spend 80% of their time reconciling CSVs.' },
        { title: 'Expensive', desc: 'A full-time CFO costs $150K+, completely out of reach for SMEs.' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2.5rem 2rem', borderTop: '4px solid #f43f5e' }}>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>{item.title}</h3>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 4: Dashboard
export const DashboardSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><LayoutDashboard size={14} /> FINSIGHT DASHBOARD</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      The Real-Time <span className="text-gradient">Financial Hub</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', padding: '2rem' }}>
      <motion.div variants={itemVariants} style={{ background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
        {/* Mock Chart Area */}
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.85rem', color: '#64748b', textTransform: 'uppercase' }}>Current Cash Balance</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#0f172a' }}>$124,500</div>
          </div>
          <Activity size={32} color="#0284c7" />
        </div>
        <div style={{ flex: 1, padding: '2rem', display: 'flex', alignItems: 'flex-end', gap: '0.5rem', height: '200px' }}>
          {[40, 60, 45, 80, 65, 90, 75].map((h, i) => (
            <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ duration: 1, delay: i * 0.1 }} style={{ flex: 1, background: 'linear-gradient(to top, #0284c7, #38bdf8)', borderRadius: '4px 4px 0 0' }} />
          ))}
        </div>
      </motion.div>
      <motion.div variants={staggerContainer} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <motion.div variants={itemVariants} style={{ padding: '1.5rem', background: '#f1f5f9', borderRadius: '8px' }}>
          <h4 style={{ fontWeight: 600, color: '#0f172a' }}>Unified View</h4>
          <p style={{ fontSize: '0.9rem', color: '#64748b', marginTop: '0.5rem' }}>See cash flow, pending invoices, and AI insights in one place.</p>
        </motion.div>
        <motion.div variants={itemVariants} style={{ padding: '1.5rem', background: '#f1f5f9', borderRadius: '8px' }}>
          <h4 style={{ fontWeight: 600, color: '#0f172a' }}>Interactive</h4>
          <p style={{ fontSize: '0.9rem', color: '#64748b', marginTop: '0.5rem' }}>Drill down into any data point instantly.</p>
        </motion.div>
      </motion.div>
    </motion.div>
  </div>
);

// Slide 5: Forecasting
export const ForecastingSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><TrendingUp size={14} /> AI FORECASTING</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      90-Day <span className="text-gradient">Cash Projection</span>
    </motion.h1>
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: '8px' }}><Zap color="#10b981" /></div>
          <div><strong style={{ color: '#0f172a' }}>TimeGPT Powered:</strong> Advanced time-series AI model.</div>
        </motion.div>
        <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: '8px' }}><Clock color="#10b981" /></div>
          <div><strong style={{ color: '#0f172a' }}>Predicts Shortages:</strong> 30/60/90 days out.</div>
        </motion.div>
        <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: '8px' }}><Target color="#10b981" /></div>
          <div><strong style={{ color: '#0f172a' }}>Daily Accuracy:</strong> Distills daily aggregated transactions into probabilistic runways.</div>
        </motion.div>
      </motion.div>
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)' }}>
        <svg width="100%" height="200" viewBox="0 0 400 200">
          <path d="M 0 150 Q 100 150, 200 100 T 400 20" fill="none" stroke="#cbd5e1" strokeWidth="4" strokeDasharray="5,5" />
          <path d="M 0 150 Q 100 150, 200 100" fill="none" stroke="#0f172a" strokeWidth="4" />
          <circle cx="200" cy="100" r="6" fill="#10b981" />
          <text x="210" y="90" fontSize="12" fill="#10b981" fontWeight="bold">TODAY</text>
          <text x="350" y="40" fontSize="12" fill="#64748b" fontWeight="bold">AI PROJECTION</text>
        </svg>
      </motion.div>
    </div>
  </div>
);

// Slide 6: Alerts
export const AlertsSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Bell size={14} /> SMART ALERTS</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Proactive <span className="text-gradient">Risk Detection</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
      <motion.div variants={itemVariants} className="glass-card" style={{ borderLeft: '4px solid #ef4444' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <AlertTriangle color="#ef4444" />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>Anomaly Detection</h3>
        </div>
        <p style={{ color: 'var(--text-muted)' }}>Automatically flags expense spikes or revenue drops instantly.</p>
      </motion.div>
      <motion.div variants={itemVariants} className="glass-card" style={{ borderLeft: '4px solid #f59e0b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <TrendingUp color="#f59e0b" />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>Trend Reversals</h3>
        </div>
        <p style={{ color: 'var(--text-muted)' }}>Notifies you when long-term cash flow patterns shift.</p>
      </motion.div>
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '1 / 3', background: '#f8fafc' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>AI-Generated Next Steps</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>It’s not just a red flag; the AI LangFlow agent provides a recommended action.</p>
        <div style={{ padding: '1rem', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#334155', fontStyle: 'italic' }}>
          "Warning: Projected cash drops below $50k in 45 days. Recommendation: Delay Q3 equipment purchase or draw from credit line."
        </div>
      </motion.div>
    </motion.div>
  </div>
);

// Slide 7: Financial Records
export const TransactionViewerSlide = () => (
  <div className="slide-content">
    <div className="slide-badge">
      <BarChart size={14} /> FINANCIAL RECORDS
    </div>

    <motion.h1
      variants={itemVariants}
      className="slide-title"
      style={{ marginTop: "2rem", marginBottom: "3rem" }}
    >
      Financial <span className="text-gradient">Records</span>
    </motion.h1>

    <div className="slide-layout-2col">
      {/* Left Column */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {/* Summary */}
        <motion.div
          variants={itemVariants}
          className="glass-card"
          style={{
            padding: "1.5rem",
          }}
        >
          <h3
            style={{
              fontSize: "1.2rem",
              fontWeight: 700,
              marginBottom: "1rem",
              color: "#0f172a",
            }}
          >
            Monthly Cash Flow
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "1rem",
            }}
          >
            <div
              style={{
                background: "#ecfdf5",
                padding: "1rem",
                borderRadius: "10px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: ".8rem", color: "#065f46" }}>
                Revenue
              </div>
              <div
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "#10b981",
                }}
              >
                $82,450
              </div>
            </div>

            <div
              style={{
                background: "#fef2f2",
                padding: "1rem",
                borderRadius: "10px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: ".8rem", color: "#991b1b" }}>
                Expenses
              </div>
              <div
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "#ef4444",
                }}
              >
                $41,320
              </div>
            </div>

            <div
              style={{
                background: "#eff6ff",
                padding: "1rem",
                borderRadius: "10px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: ".8rem", color: "#1d4ed8" }}>
                Net Cash Flow
              </div>
              <div
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "#2563eb",
                }}
              >
                +$41,130
              </div>
            </div>
          </div>
        </motion.div>

        {/* Transactions Table */}
        <motion.div
          variants={itemVariants}
          className="glass-card"
          style={{ padding: "1rem" }}
        >
          <h3
            style={{
              fontSize: "1.1rem",
              marginBottom: "1rem",
              color: "#0f172a",
            }}
          >
            Recent Transactions
          </h3>

          {[
            {
              date: "Oct 12",
              desc: "Stripe Payout",
              type: "Revenue",
              amt: "+$8,450",
            },
            {
              date: "Oct 14",
              desc: "AWS Cloud",
              type: "Expense",
              amt: "-$1,200",
            },
            {
              date: "Oct 15",
              desc: "Office Rent",
              type: "Expense",
              amt: "-$4,500",
            },

          ].map((tx, idx) => (
            <div
              key={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "1.2fr 2fr 1.5fr 1fr",
                padding: ".9rem 0",
                borderBottom:
                  idx !== 3 ? "1px solid #e2e8f0" : "none",
                alignItems: "center",
              }}
            >
              <span style={{ color: "#64748b", fontSize: ".85rem" }}>
                {tx.date}
              </span>

              <span style={{ fontWeight: 600 }}>{tx.desc}</span>

              <span
                style={{
                  background: "#f1f5f9",
                  borderRadius: "6px",
                  padding: ".25rem .5rem",
                  textAlign: "center",
                  fontSize: ".8rem",
                }}
              >
                {tx.type}
              </span>

              <span
                style={{
                  textAlign: "right",
                  fontWeight: 700,
                  color:
                    tx.amt.startsWith("+")
                      ? "#10b981"
                      : "#ef4444",
                }}
              >
                {tx.amt}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Right Column */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
        }}
      >
        <motion.div variants={itemVariants}>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "#0f172a",
            }}
          >
            Transaction Viewer
          </h3>

          <p
            style={{
              color: "var(--text-muted)",
              marginTop: ".75rem",
              lineHeight: 1.7,
              marginBottom: "2rem",
            }}
          >
            Monitor the company's monthly cash activity through a
            complete ledger of incoming and outgoing transactions.

          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "#0f172a",
            }}
          >
            Bills Management
          </h3>

          <p
            style={{
              color: "var(--text-muted)",
              marginTop: ".75rem",
              lineHeight: 1.7,
            }}
          >
            Monitor bill status and automatically convert paid bills into transactions for accurate cash flow forecasting.
          </p>
        </motion.div>
      </motion.div>
    </div>
  </div>
);

// Slide 8: Upload CSV
export const UploadCsvSlide = () => (
  <div
    className="slide-content"
    style={{ alignItems: "center", textAlign: "center" }}
  >
    <div className="slide-badge">
      <Upload size={14} /> DATA IMPORT
    </div>

    <motion.h1
      variants={itemVariants}
      className="slide-title"
      style={{ marginTop: "2rem", marginBottom: "1rem" }}
    >
      Import Financial <span className="text-gradient">Data</span>
    </motion.h1>

    <motion.p
      variants={itemVariants}
      style={{
        fontSize: "1.2rem",
        color: "var(--text-muted)",
        marginBottom: "3rem",
        maxWidth: "750px",
      }}
    >
      Upload transaction or invoice CSV files to instantly populate
      your financial records and improve cash flow forecasting.
    </motion.p>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "2rem",
        width: "100%",
        maxWidth: "900px",
      }}
    >
      {/* Transactions Upload */}
      <motion.div
        variants={itemVariants}
        className="glass-card"
        style={{
          padding: "3rem 2rem",
          border: "2px dashed #cbd5e1",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <div
          style={{
            background: "#ecfeff",
            padding: "1.25rem",
            borderRadius: "50%",
          }}
        >
          <Upload size={42} color="#0891b2" />
        </div>

        <h3
          style={{
            fontSize: "1.35rem",
            fontWeight: 700,
            color: "#0f172a",
          }}
        >
          Transactions
        </h3>

        <p style={{ color: "#64748b" }}>
          Import bank transaction CSV files to build your cash flow
          history and financial reports.
        </p>
      </motion.div>

      {/* Bills Upload */}
      <motion.div
        variants={itemVariants}
        className="glass-card"
        style={{
          padding: "3rem 2rem",
          border: "2px dashed #cbd5e1",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <div
          style={{
            background: "#fef3c7",
            padding: "1.25rem",
            borderRadius: "50%",
          }}
        >
          <Upload size={42} color="#d97706" />
        </div>

        <h3
          style={{
            fontSize: "1.35rem",
            fontWeight: 700,
            color: "#0f172a",
          }}
        >
          Bills & Invoices
        </h3>

        <p style={{ color: "#64748b" }}>
          Import invoice CSV files to track paid and unpaid bills and
          support future cash flow predictions.
        </p>
      </motion.div>
    </div>
  </div>
);
// Slide 9: User Roles
// Slide: User Roles
export const UserRolesSlide = () => (
  <div className="slide-content">
    <div className="slide-badge">
      <Users size={14} /> ROLE-BASED ACCESS
    </div>

    <motion.h1
      variants={itemVariants}
      className="slide-title"
      style={{ marginTop: "2rem", marginBottom: "1rem" }}
    >
      Collaborative <span className="text-gradient">Workspaces</span>
    </motion.h1>

    <motion.p
      variants={itemVariants}
      style={{
        textAlign: "center",
        fontSize: "1.15rem",
        color: "var(--text-muted)",
        marginBottom: "3rem",
        maxWidth: "750px",
        alignSelf: "center",
      }}
    >
      FinSight uses role-based access control to ensure every user has
      the right permissions while keeping financial data secure.
    </motion.p>

    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "2rem",
        width: "100%",
      }}
    >
      {/* ================= OWNER ================= */}
      <motion.div
        variants={itemVariants}
        className="glass-card"
        style={{
          padding: "2rem",
          borderTop: "5px solid #0284c7",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "#e0f2fe",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Building size={32} color="#0284c7" />
          </div>

          <div>
            <h3
              style={{
                fontSize: "1.7rem",
                fontWeight: 700,
                color: "#0f172a",
                margin: 0,
              }}
            >
              Owner
            </h3>

            <p
              style={{
                color: "#64748b",
                margin: "0.25rem 0 0",
              }}
            >
              Company Administrator
            </p>
          </div>
        </div>

        {/* Permission Chips */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          {[
            "Dashboard",
            "Forecasting",
            "Scenarios",
            "AI Assistant",
            "Manage Users",
            "Settings",
          ].map((item) => (
            <div
              key={item}
              style={{
                padding: "0.55rem 0.9rem",
                background: "#eff6ff",
                borderRadius: "999px",
                color: "#1e40af",
                fontWeight: 600,
                fontSize: "0.9rem",
              }}
            >
              ✓ {item}
            </div>
          ))}
        </div>

        {/* Access Badge */}
        <div
          style={{
            marginTop: "auto",
            display: "inline-flex",
            width: "fit-content",
            padding: "0.5rem 1rem",
            background: "#0284c7",
            color: "white",
            borderRadius: "999px",
            fontWeight: 600,
          }}
        >
          Full Access
        </div>
      </motion.div>

      {/* ================= ACCOUNTANT ================= */}
      <motion.div
        variants={itemVariants}
        className="glass-card"
        style={{
          padding: "2rem",
          borderTop: "5px solid #10b981",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "#dcfce7",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <FileText size={32} color="#10b981" />
          </div>

          <div>
            <h3
              style={{
                fontSize: "1.7rem",
                fontWeight: 700,
                color: "#0f172a",
                margin: 0,
              }}
            >
              Accountant
            </h3>

            <p
              style={{
                color: "#64748b",
                margin: "0.25rem 0 0",
              }}
            >
              Financial Operations
            </p>
          </div>
        </div>

        {/* Permission Chips */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          {[
            "Dashboard",
            "Transactions",
            "Bills",
            "CSV Upload",
            "AI Assistant",
          ].map((item) => (
            <div
              key={item}
              style={{
                padding: "0.55rem 0.9rem",
                background: "#ecfdf5",
                borderRadius: "999px",
                color: "#047857",
                fontWeight: 600,
                fontSize: "0.9rem",
              }}
            >
              ✓ {item}
            </div>
          ))}
        </div>

        {/* Access Badge */}
        <div
          style={{
            marginTop: "auto",
            display: "inline-flex",
            width: "fit-content",
            padding: "0.5rem 1rem",
            background: "#10b981",
            color: "white",
            borderRadius: "999px",
            fontWeight: 600,
          }}
        >
          Operational Access
        </div>
      </motion.div>
    </motion.div>
  </div>
);

// Slide 10: Admin & Support
export const AdminSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Settings size={14} /> PLATFORM OPERATIONS</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Cross-Tenant <span className="text-gradient">Management</span>
    </motion.h1>
    <div className="slide-layout-2col">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <motion.div variants={itemVariants}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>Admin Dashboard</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Platform operators have cross-tenant visibility to manage all companies and users.</p>
        </motion.div>
        <motion.div variants={itemVariants}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>Support Ticket System</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Integrated workflow for users to request help or Admin elevation privileges securely.</p>
        </motion.div>
      </motion.div>
      <motion.div variants={itemVariants} className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem', background: '#f8fafc' }}>
        <MessageSquare size={120} color="#94a3b8" strokeWidth={1} />
      </motion.div>
    </div>
  </div>
);

// Slide 11: Tenant Security
export const SecuritySlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><ShieldCheck size={14} /> ARCHITECTURE</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Multi-Tenant <span className="text-gradient">Data Privacy</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
      {[
        { title: 'Global Query Filters', desc: 'EF Core enforces CompanyId isolation at the database layer. Cross-tenant leakage is mathematically impossible.' },
        { title: 'JWT Claims', desc: 'Authentication embeds the CompanyId securely. Users cannot tamper with their tenant scope.' },
        { title: 'API Hardening', desc: 'Enterprise-grade security across all endpoints, background jobs, and AI webhooks.' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2rem', borderTop: '4px solid #8b5cf6' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>{item.title}</h3>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>{item.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 12: Simulator
export const SimulatorSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Activity size={14} /> WHAT-IF ANALYSIS</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      The Scenario <span className="text-gradient">Simulator</span>
    </motion.h1>
    <div className="slide-layout-2col">
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#f8fafc' }}>
        <svg width="100%" height="150" viewBox="0 0 300 150">
          <path d="M 0 75 L 100 75" stroke="#94a3b8" strokeWidth="4" />
          <path d="M 100 75 Q 150 75, 200 30 L 300 30" fill="none" stroke="#10b981" strokeWidth="4" />
          <path d="M 100 75 Q 150 75, 200 120 L 300 120" fill="none" stroke="#ef4444" strokeWidth="4" />
          <circle cx="100" cy="75" r="8" fill="#0284c7" />
          <text x="70" y="55" fontSize="14" fill="#0f172a" fontWeight="bold">Decision</text>
        </svg>
      </motion.div>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <motion.div variants={itemVariants}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>Test Alternate Timelines</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Model the impact of hiring, large purchases, or price changes before committing capital.</p>
        </motion.div>
        <motion.div variants={itemVariants}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>Compare Options</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Group scenarios to compare multiple investor term sheets or business strategies side-by-side.</p>
        </motion.div>
      </motion.div>
    </div>
  </div>
);

// Slide 13: Competitors
export const CompetitorsSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><Target size={14} /> COMPETITIVE LANDSCAPE</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Why <span className="text-gradient">FinSight Wins</span>
    </motion.h1>
    <motion.div variants={itemVariants} className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1.5rem', background: '#f1f5f9', fontWeight: 700, color: '#0f172a', borderBottom: '2px solid #e2e8f0' }}>
        <div>Capability</div>
        <div style={{ textAlign: 'center' }}>QuickBooks</div>
        <div style={{ textAlign: 'center' }}>Runway</div>
        <div style={{ textAlign: 'center', color: '#0284c7' }}>FinSight</div>
      </div>
      {[
        { feature: 'Historical Bookkeeping', qb: '✅', rw: '❌', fs: '✅' },
        { feature: 'AI Time-Series Forecasting', qb: '❌', rw: '✅', fs: '✅' },
        { feature: 'Natural Language Q&A', qb: '❌', rw: '❌', fs: '✅' },
        { feature: 'Scenario Simulation', qb: '❌', rw: 'Partial', fs: '✅' },
        { feature: 'SME-First Pricing', qb: '✅', rw: '❌', fs: '✅' },
      ].map((row, idx) => (
        <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1.25rem 1.5rem', borderBottom: '1px solid #e2e8f0', color: '#475569' }}>
          <div style={{ fontWeight: 500 }}>{row.feature}</div>
          <div style={{ textAlign: 'center' }}>{row.qb}</div>
          <div style={{ textAlign: 'center' }}>{row.rw}</div>
          <div style={{ textAlign: 'center' }}>{row.fs}</div>
        </div>
      ))}
    </motion.div>
  </div>
);

// Slide 14: Real Time Edge
export const RealTimeEdgeSlide = () => (
  <div className="slide-content" style={{ alignItems: 'center', textAlign: 'center' }}>
    <div className="slide-badge"><Zap size={14} /> COMPETITIVE EDGE</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      The <span className="text-gradient">Real-Time</span> Edge
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="glass-card" style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '2rem', padding: '3rem' }}>
      <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center' }}>
        <Zap size={64} color="#f59e0b" />
      </motion.div>
      <motion.h3 variants={itemVariants} style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0f172a' }}>SignalR Push Technology</motion.h3>
      <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
        Dashboards automatically refresh when forecasts are generated or alerts are detected.
        No manual reloading required. You always have the latest business insights.
      </motion.p>
    </motion.div>
  </div>
);

// Slide 15: Future Work
export const FutureWorkSlide = () => (
  <div className="slide-content">
    <div className="slide-badge"><TrendingUp size={14} /> ROADMAP</div>
    <motion.h1 variants={itemVariants} className="slide-title" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      Future <span className="text-gradient">Work</span>
    </motion.h1>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
      {[
        { title: 'ERP Integrations', desc: 'Direct sync with QuickBooks, Xero, and SAP to eliminate CSV uploads entirely.' },
        { title: 'Open Banking API', desc: 'Direct bank connections via Plaid for live, real-time cash flow ingestion.' },
        { title: 'Predictive Fraud Detection', desc: 'Machine learning models to instantly identify unusual transactions before losses occur.' },
        { title: 'Budget Planning', desc: 'Create annual budgets and compare actual performance against planned targets.' }
      ].map((item, idx) => (
        <motion.div variants={itemVariants} key={idx} className="glass-card" style={{ padding: '2rem', borderTop: '4px solid #38bdf8' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem' }}>{item.title}</h3>
          <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

// Slide 16: The Grand Canvas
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
      {/* Light mode canvas blocks */}
      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '1 / 3', gridRow: '1 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #38bdf8' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Handshake size={16} /> Key Partners</h3>
        <ul style={{ fontSize: '0.85rem', color: '#64748b', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Nixtla (TimeGPT)</li>
          <li>Anthropic / Groq</li>
          <li>Langflow</li>
          <li>Microsoft Azure</li>
          <li>QuickBooks / Xero</li>
        </ul>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '3 / 5', gridRow: '1 / 3', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #fbbf24' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Activity size={16} /> Key Activities</h3>
        <ul style={{ fontSize: '0.85rem', color: '#64748b', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>AI Pipeline Ops</li>
          <li>Model Accuracy Tracking</li>
          <li>API Integration Builds</li>
        </ul>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '3 / 5', gridRow: '3 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #a855f7' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#a855f7', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Search size={16} /> Key Resources</h3>
        <ul style={{ fontSize: '0.85rem', color: '#64748b', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Forecast Pipeline</li>
          <li>Context Envelope IP</li>
        </ul>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '5 / 7', gridRow: '1 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #10b981', background: '#f0fdf4' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Target size={16} /> Value Proposition</h3>
        <p style={{ fontSize: '1rem', fontWeight: 600, fontStyle: 'italic', color: '#0f172a' }}>"See the future before it happens."</p>
        <ul style={{ fontSize: '0.85rem', color: '#64748b', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>90-Day AI Forecasting</li>
          <li>Proactive Risk Alerts</li>
          <li>Natural Language Chat</li>
          <li>What-If Scenario Simulator</li>
        </ul>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '7 / 9', gridRow: '1 / 3', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #f43f5e' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f43f5e', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Users size={16} /> Relationships</h3>
        <ul style={{ fontSize: '0.85rem', color: '#64748b', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Automated Self-Service</li>
          <li>AI-Powered Assistance</li>
          <li>Data Moat (Lock-in)</li>
        </ul>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '7 / 9', gridRow: '3 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #38bdf8' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Upload size={16} /> Channels</h3>
        <ul style={{ fontSize: '0.85rem', color: '#64748b', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Product-Led Growth</li>
          <li>App Marketplaces</li>
        </ul>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '9 / 11', gridRow: '1 / 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #fbbf24' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Building size={16} /> Cust. Segments</h3>
        <ul style={{ fontSize: '0.85rem', color: '#64748b', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <li><strong>Primary:</strong> SME Owners</li>
          <li><strong>Secondary:</strong> Accountants</li>
          <li><strong>Tertiary:</strong> Fractional CFOs</li>
        </ul>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '1 / 6', gridRow: '4 / 5', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '4px solid #ef4444' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><AlertTriangle size={16} /> Cost Structure</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>
          <span><strong>20-30%</strong> AI APIs</span>
          <span><strong>10-15%</strong> Cloud Infra</span>
          <span><strong>35-45%</strong> Salaries</span>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ gridColumn: '6 / 11', gridRow: '4 / 5', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '4px solid #10b981' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Coins size={16} /> Revenue Streams</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>
          <span><strong>$49-$349/mo</strong> SaaS Subs</span>
          <span><strong>$99/seat</strong> Partner B2B</span>
          <span><strong>$0.10/q</strong> AI Credits</span>
        </div>
      </motion.div>
    </motion.div>
  </div>
);

// Slide 17: Conclusion
export const ConclusionSlide = () => (
  <div className="slide-content" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', height: '100%' }}>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
      <motion.div variants={itemVariants} style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1.5rem', borderRadius: '50%' }}>
        <Target size={64} color="#10b981" />
      </motion.div>
      <motion.h1 variants={itemVariants} className="slide-title">
        The Future is <span className="text-gradient">Here</span>
      </motion.h1>
      <motion.p variants={itemVariants} style={{ fontSize: '1.75rem', color: 'var(--text-muted)', maxWidth: '800px', lineHeight: 1.5 }}>
        Thank you for viewing the FinSight Pitch Deck.
      </motion.p>
    </motion.div>
  </div>
);
