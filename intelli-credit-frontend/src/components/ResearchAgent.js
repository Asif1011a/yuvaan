import React, { useState, useEffect } from 'react';

const ResearchAgent = ({ caseId, dueDiligenceNotes, researchFindings, onAddNote, onNextStep, runResearchAgent, loading }) => {
  const [customNote, setCustomNote] = useState('');
  const [localFindings, setLocalFindings] = useState([]);

  const defaultFindings = [
    {
      id: 1,
      title: 'GST Scrutiny Notice Issued',
      risk: 'high',
      type: 'high-risk',
      content: 'Company received GST scrutiny notice for FY 2022-23 regarding input tax credit mismatch of ₹12.5 lakhs.',
      source: 'GST Portal, Economic Times'
    },
    {
      id: 2,
      title: 'Textile Sector Slowdown',
      risk: 'medium',
      type: 'sector-risk',
      content: 'Indian textile exports declined 8% YoY due to global demand contraction and rising cotton prices.',
      source: 'IBEF Report, Business Standard'
    },
    {
      id: 3,
      title: 'Promoter Directorship Concern',
      risk: 'medium',
      type: 'high-risk',
      content: 'Promoter Rajesh Kumar is director in 3 other entities, one of which was struck off by MCA in 2021.',
      source: 'MCA Portal'
    },
    {
      id: 4,
      title: 'Pending Litigation',
      risk: 'high',
      type: 'litigation',
      content: 'Civil suit filed by supplier for non-payment of ₹18 lakhs. Case pending in District Court, Mumbai.',
      source: 'eCourts Portal'
    },
    {
      id: 5,
      title: 'CIBIL Commercial Report',
      risk: 'low',
      type: 'positive',
      content: 'No adverse remarks. All existing facilities regular. CIBIL Rank: 3/10 (Low Risk).',
      source: 'CIBIL Commercial Bureau'
    },
    {
      id: 6,
      title: 'GST Turnover vs Bank Credit',
      risk: 'high',
      type: 'high-risk',
      content: 'GST reported turnover ₹45 Cr vs Bank credit inflows ₹38 Cr. Variance of 18% raises revenue inflation concern.',
      source: 'Internal Analysis'
    }
  ];

  useEffect(() => {
    if (researchFindings && researchFindings.length > 0) {
      setLocalFindings(researchFindings);
    } else {
      setLocalFindings(defaultFindings);
    }
  }, [researchFindings]);

  useEffect(() => {
    if (caseId && runResearchAgent && localFindings.length === 0) {
      runResearchAgent();
    }
  }, [caseId]);

  const displayFindings = localFindings.length > 0 ? localFindings : defaultFindings;

  const quickNotes = [
    'Factory operating at 40% capacity',
    'Inventory appears outdated',
    'Management evasive on receivables',
    'Plant modernized recently',
    'Strong promoter confidence'
  ];

  const handleAddQuickNote = (note) => {
    if (!dueDiligenceNotes.includes(note)) {
      onAddNote(note);
    }
  };

  const handleAddCustomNote = () => {
    if (customNote.trim()) {
      onAddNote(customNote);
      setCustomNote('');
    }
  };

  return (
    <div className="panel active">
      <h2 className="panel-title">Research Agent</h2>
      <p className="panel-subtitle">
        AI-powered secondary research and primary due diligence integration
      </p>

      {loading && (
        <div style={{ padding: '20px', background: 'var(--gold-light)', borderRadius: '2px', marginBottom: '20px' }}>
          Loading research findings...
        </div>
      )}

      <h3 style={{ fontSize: '14px', marginBottom: '16px', fontWeight: 600 }}>
        External Intelligence Findings
      </h3>

      <div className="research-grid">
        {displayFindings.map((finding) => (
          <div key={finding.id} className={`research-card ${finding.type}`}>
            <div className="research-header">
              <div className="research-title">{finding.title}</div>
              <span className={`risk-badge ${finding.risk}`}>
                {finding.risk.toUpperCase()} RISK
              </span>
            </div>
            <div className="research-content">{finding.content}</div>
            <div className="research-source">Source: {finding.source}</div>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: '14px', marginTop: '32px', marginBottom: '16px', fontWeight: 600 }}>
        Primary Due Diligence Notes
      </h3>

      <div className="dd-section">
        <div className="dd-title">QUICK ADD OBSERVATIONS</div>
        <div className="dd-chips">
          {quickNotes.map((note, idx) => (
            <div
              key={idx}
              className="dd-chip"
              onClick={() => handleAddQuickNote(note)}
            >
              + {note}
            </div>
          ))}
        </div>

        <div className="field-group" style={{ marginTop: '16px' }}>
          <label className="field-label">CUSTOM OBSERVATION</label>
          <textarea
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            placeholder="Enter site visit notes, management interview observations, or other qualitative insights..."
          />
        </div>

        <button className="btn btn-outline" onClick={handleAddCustomNote}>
          Add Note
        </button>

        {dueDiligenceNotes.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <div className="dd-title">ADDED NOTES ({dueDiligenceNotes.length})</div>
            {dueDiligenceNotes.map((note, idx) => (
              <div
                key={idx}
                style={{
                  padding: '10px',
                  background: 'var(--cream)',
                  border: '1px solid var(--border)',
                  borderRadius: '2px',
                  marginBottom: '8px',
                  fontSize: '12px'
                }}
              >
                • {note}
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        className="btn btn-primary"
        onClick={onNextStep}
        style={{ marginTop: '24px' }}
        disabled={loading}
      >
        Proceed to Risk Scoring →
      </button>
    </div>
  );
};

export default ResearchAgent;
