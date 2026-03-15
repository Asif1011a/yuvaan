import React, { useState } from 'react';

const DataIngestor = ({
  caseId,
  companyData,
  uploadedFiles,
  onFileUpload,
  onCompanyDataChange,
  onNextStep,
  setProcessing,
  processing,
  loading,
  runDataIngestion
}) => {
  const [showProcessing, setShowProcessing] = useState(false);
  const [processSteps, setProcessSteps] = useState([
    { id: 1, text: 'Extracting PDF text and metadata', done: false, active: false },
    { id: 2, text: 'Parsing Balance Sheet and P&L', done: false, active: false },
    { id: 3, text: 'Cross-checking GST 3B vs 2A', done: false, active: false },
    { id: 4, text: 'Analysing bank cash flows', done: false, active: false },
    { id: 5, text: 'NLP on auditor remarks', done: false, active: false },
    { id: 6, text: 'Computing DSCR, leverage ratios', done: false, active: false }
  ]);

  const documents = [
    { id: 'annual_report', label: 'Annual Report', icon: '📄', hint: 'PDF, max 50MB' },
    { id: 'gst_returns', label: 'GST Returns', icon: '📊', hint: 'GSTR-1, 2A, 3B' },
    { id: 'bank_statements', label: 'Bank Statements', icon: '🏦', hint: 'Last 12 months' },
    { id: 'itr_filing', label: 'ITR Filing', icon: '📑', hint: 'Last 3 years' }
  ];

  const handleFileChange = async (docId, event) => {
    const file = event.target.files[0];
    if (file) {
      await onFileUpload(docId, file);
    }
  };

  const runIngestion = async () => {
    setShowProcessing(true);
    setProcessing(true);

    let currentStepIndex = 0;
    const interval = setInterval(() => {
      setProcessSteps((prev) =>
        prev.map((step, idx) => {
          if (idx < currentStepIndex) return { ...step, done: true, active: false };
          if (idx === currentStepIndex) return { ...step, active: true };
          return step;
        })
      );

      currentStepIndex++;
      if (currentStepIndex > processSteps.length) {
        clearInterval(interval);
        
        // Call backend API
        if (runDataIngestion) {
          runDataIngestion().then(() => {
            setTimeout(() => {
              setProcessing(false);
              setShowProcessing(false);
              onNextStep();
            }, 500);
          }).catch(() => {
            setProcessing(false);
            setShowProcessing(false);
          });
        } else {
          setTimeout(() => {
            setProcessing(false);
            setShowProcessing(false);
            onNextStep();
          }, 500);
        }
      }
    }, 800);
  };

  return (
    <div className="panel active">
      <h2 className="panel-title">Data Ingestor</h2>
      <p className="panel-subtitle">
        Upload borrower documents for automated extraction and analysis
      </p>

      <div className="field-group">
        <label className="field-label">COMPANY NAME</label>
        <input
          type="text"
          value={companyData.name}
          onChange={(e) => onCompanyDataChange('name', e.target.value)}
        />
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">CIN</label>
          <input
            type="text"
            value={companyData.cin}
            onChange={(e) => onCompanyDataChange('cin', e.target.value)}
          />
        </div>
        <div className="field-group">
          <label className="field-label">PAN</label>
          <input
            type="text"
            value={companyData.pan}
            onChange={(e) => onCompanyDataChange('pan', e.target.value)}
          />
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">SECTOR</label>
          <select
            value={companyData.sector}
            onChange={(e) => onCompanyDataChange('sector', e.target.value)}
          >
            <option>Textile Manufacturing</option>
            <option>Steel & Metal</option>
            <option>NBFC</option>
            <option>Auto Ancillary</option>
            <option>Pharmaceuticals</option>
            <option>IT Services</option>
          </select>
        </div>
        <div className="field-group">
          <label className="field-label">LOAN AMOUNT (₹)</label>
          <input
            type="number"
            value={companyData.loanAmount}
            onChange={(e) => onCompanyDataChange('loanAmount', e.target.value)}
          />
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">PROMOTERS</label>
        <input
          type="text"
          value={companyData.promoters}
          onChange={(e) => onCompanyDataChange('promoters', e.target.value)}
        />
      </div>

      <h3 style={{ fontSize: '14px', marginTop: '32px', marginBottom: '16px', fontWeight: 600 }}>
        Upload Documents
      </h3>

      <div className="upload-grid">
        {documents.map((doc) => (
          <label
            key={doc.id}
            className={`upload-card ${uploadedFiles[doc.id] ? 'uploaded' : ''}`}
          >
            <input
              type="file"
              onChange={(e) => handleFileChange(doc.id, e)}
              accept=".pdf,.xlsx,.csv"
            />
            <span className="upload-icon">{doc.icon}</span>
            <div className="upload-label">{doc.label}</div>
            <div className="upload-hint">{doc.hint}</div>
            {uploadedFiles[doc.id] && (
              <div className="upload-status">✓ {uploadedFiles[doc.id].name}</div>
            )}
          </label>
        ))}
      </div>

      {showProcessing && (
        <div className="processing-box active">
          <div className="processing-title">PROCESSING DOCUMENTS...</div>
          {processSteps.map((step) => (
            <div
              key={step.id}
              className={`process-step ${step.done ? 'done' : ''} ${step.active ? 'active' : ''}`}
            >
              <span className="ps-icon">{step.done ? '✓' : step.active ? '' : '○'}</span>
              {step.active && <div className="spinner"></div>}
              {step.text}
            </div>
          ))}
        </div>
      )}

      {!showProcessing && (
        <button
          className="btn btn-primary"
          onClick={runIngestion}
          style={{ marginTop: '24px' }}
        >
          Run Data Ingestor →
        </button>
      )}
    </div>
  );
};

export default DataIngestor;
