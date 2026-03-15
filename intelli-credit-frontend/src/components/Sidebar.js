import React from 'react';

const Sidebar = ({ companyData, currentStep, uploadedFiles, caseId }) => {
  const uploadProgress = Object.keys(uploadedFiles).length * 25;

  return (
    <div className="sidebar">
      <div className="sidebar-section">
        <div className="sidebar-title">CASE ID</div>
        <div className="sidebar-value" style={{ fontSize: '11px', fontFamily: 'IBM Plex Mono, monospace' }}>
          {caseId || 'Not created'}
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">BORROWER</div>
        <div className="sidebar-value">{companyData.name}</div>
        <div className="sidebar-badge">CORPORATE</div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">SECTOR</div>
        <div className="sidebar-value">{companyData.sector}</div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">REQUESTED AMOUNT</div>
        <div className="sidebar-value">
          ₹{(parseInt(companyData.loanAmount) / 10000000).toFixed(1)} Cr
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">APPRAISAL STATUS</div>
        <div className="sidebar-value">
          {currentStep === 0 && 'Data Collection'}
          {currentStep === 1 && 'Research Phase'}
          {currentStep === 2 && 'Risk Analysis'}
          {currentStep === 3 && 'CAM Generation'}
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(currentStep + 1) * 25}%` }}></div>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">DOCUMENTS UPLOADED</div>
        <div className="sidebar-value">{Object.keys(uploadedFiles).length} / 4</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${uploadProgress}%` }}></div>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">IDENTIFIERS</div>
        <div style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
          CIN: {companyData.cin}
        </div>
        <div style={{ fontSize: '11px', color: 'var(--muted)' }}>
          PAN: {companyData.pan}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
