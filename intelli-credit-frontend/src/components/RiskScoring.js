import React, { useEffect, useState } from 'react';

const RiskScoring = ({ caseId, dueDiligenceNotes, riskScoreData, onNextStep, calculateRiskScore, loading }) => {
  const [localScoreData, setLocalScoreData] = useState(null);

  const defaultScoreData = {
    fiveCsScores: [
      { label: 'Character', score: 14, max: 20, level: 'medium' },
      { label: 'Capacity', score: 11, max: 20, level: 'low' },
      { label: 'Capital', score: 16, max: 20, level: 'high' },
      { label: 'Collateral', score: 12, max: 20, level: 'medium' },
      { label: 'Conditions', score: 10, max: 20, level: 'low' }
    ],
    metrics: [
      { label: 'DSCR', value: '1.35x', status: 'positive' },
      { label: 'Net Worth', value: '₹22 Cr', status: 'positive' },
      { label: 'Debt/Equity', value: '2.1x', status: 'warning' },
      { label: 'GST Turnover', value: '₹45 Cr', status: 'positive' },
      { label: 'GST vs Bank Gap', value: '18%', status: 'danger' },
      { label: 'Capacity Utilisation', value: '40%', status: 'danger' }
    ],
    riskFlags: [
      {
        title: 'GST Revenue Inflation',
        impact: '-₹5 Cr limit',
        level: 'high',
        desc: 'Significant variance between GST turnover and bank inflows suggests revenue quality concerns.'
      },
      {
        title: 'Active Litigation',
        impact: '-2 score points',
        level: 'high',
        desc: 'Pending civil suit for supplier payment default indicates working capital stress.'
      },
      {
        title: 'Promoter Character Risk',
        impact: '+1.5% premium',
        level: 'medium',
        desc: 'Association with struck-off entity raises governance concerns.'
      },
      {
        title: 'Low Capacity Utilization',
        impact: '-₹3 Cr limit',
        level: 'high',
        desc: 'Factory operating at 40% capacity per site visit reduces repayment confidence.'
      },
      {
        title: 'Sector Headwinds',
        impact: '+0.75% premium',
        level: 'medium',
        desc: 'Textile sector facing export decline and margin pressure.'
      },
      {
        title: 'Strong Collateral',
        impact: '+₹2 Cr limit',
        level: 'positive',
        desc: 'Unencumbered property worth ₹18 Cr provides good security cover.'
      },
      {
        title: 'Clean NPA History',
        impact: '-0.5% premium',
        level: 'positive',
        desc: 'No adverse CIBIL remarks, all existing facilities regular.'
      }
    ]
  };

  useEffect(() => {
    if (riskScoreData) {
      setLocalScoreData(riskScoreData);
    } else {
      setLocalScoreData(defaultScoreData);
    }
  }, [riskScoreData]);

  useEffect(() => {
    if (caseId && calculateRiskScore && !riskScoreData) {
      calculateRiskScore();
    }
  }, [caseId]);

  const displayData = localScoreData || defaultScoreData;
  const { fiveCsScores, metrics, riskFlags } = displayData;

  const totalScore = fiveCsScores.reduce((sum, item) => sum + item.score, 0);
  const maxScore = fiveCsScores.reduce((sum, item) => sum + item.max, 0);

  return (
    <div className="panel active">
      <h2 className="panel-title">Risk Scoring & Analysis</h2>
      <p className="panel-subtitle">
        Explainable Five Cs of Credit assessment with key metrics
      </p>

      {loading && (
        <div style={{ padding: '20px', background: 'var(--gold-light)', borderRadius: '2px', marginBottom: '20px' }}>
          Calculating risk scores...
        </div>
      )}

      <h3 style={{ fontSize: '14px', marginBottom: '16px', fontWeight: 600 }}>
        Key Credit Metrics
      </h3>

      <div className="metrics-grid">
        {metrics.map((metric, idx) => (
          <div key={idx} className={`metric-card ${metric.status}`}>
            <div className="metric-label">{metric.label}</div>
            <div className="metric-value">{metric.value}</div>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: '14px', marginTop: '32px', marginBottom: '16px', fontWeight: 600 }}>
        Five Cs of Credit Score
      </h3>

      <div className="score-section">
        {fiveCsScores.map((item, idx) => (
          <div key={idx} className="score-item">
            <div className="score-header">
              <span className="score-label">{item.label}</span>
              <span className="score-value">
                {item.score} / {item.max}
              </span>
            </div>
            <div className="score-bar">
              <div
                className={`score-fill ${item.level}`}
                style={{ width: `${(item.score / item.max) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}

        <div
          style={{
            marginTop: '24px',
            padding: '20px',
            background: 'var(--ink)',
            color: 'var(--paper)',
            borderRadius: '2px'
          }}
        >
          <div style={{ fontSize: '12px', color: 'var(--gold)', marginBottom: '8px' }}>
            TOTAL CREDIT SCORE
          </div>
          <div style={{ fontSize: '32px', fontWeight: 600 }}>
            {totalScore} / {maxScore}
          </div>
          <div style={{ fontSize: '14px', color: 'var(--gold)', marginTop: '8px' }}>
            Risk Grade: MODERATE
          </div>
        </div>
      </div>

      <h3 style={{ fontSize: '14px', marginTop: '32px', marginBottom: '16px', fontWeight: 600 }}>
        Risk Flags & Impact Analysis
      </h3>

      <div className="risk-flags">
        {riskFlags.map((flag, idx) => (
          <div key={idx} className={`risk-flag ${flag.level}`}>
            <div className="risk-flag-header">
              <div className="risk-flag-title">{flag.title}</div>
              <div className="risk-flag-impact">{flag.impact}</div>
            </div>
            <div className="risk-flag-desc">{flag.desc}</div>
          </div>
        ))}
      </div>

      {dueDiligenceNotes.length > 0 && (
        <div
          style={{
            background: 'white',
            border: '1px solid var(--border)',
            padding: '20px',
            borderRadius: '2px',
            marginTop: '20px'
          }}
        >
          <div
            style={{
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: '11px',
              letterSpacing: '1px',
              marginBottom: '12px',
              fontWeight: 500
            }}
          >
            DUE DILIGENCE IMPACT
          </div>
          <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: '1.6' }}>
            {dueDiligenceNotes.length} primary observation(s) integrated into risk model. Key
            concerns around capacity utilization have reduced recommended limit by ₹3 Cr.
          </div>
        </div>
      )}

      <button
        className="btn btn-primary"
        onClick={onNextStep}
        style={{ marginTop: '24px' }}
        disabled={loading}
      >
        Generate CAM Report →
      </button>
    </div>
  );
};

export default RiskScoring;
