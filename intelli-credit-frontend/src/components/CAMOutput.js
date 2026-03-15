import React, { useEffect } from 'react';
import { downloadCAMAsDocx } from '../utils/docxGenerator';
import creditService from '../services/creditService';

const CAMOutput = ({ caseId, companyData, camData, generateCAMReport, loading }) => {
  
  useEffect(() => {
    if (caseId && generateCAMReport && !camData) {
      generateCAMReport();
    }
  }, [caseId]);

  const recommendation = {
    decision: 'Conditional Approval',
    recommendedAmount: '₹3.2 Crore',
    interestRate: 'Repo + 3.25%',
    tenure: '12 Months',
    riskGrade: 'Moderate',
    conditions: [
      'Quarterly stock statements mandatory',
      'Collateral top-up to maintain 150% coverage',
      'Personal guarantee of all promoters',
      'Monthly receivables aging report',
      'Site visit monitoring every 6 months'
    ]
  };

  const handleDownloadCAM = async () => {
    try {
      if (caseId) {
        // Try to download from backend
        const blob = await creditService.downloadCAM(caseId);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CAM_${companyData.name.replace(/\s+/g, '_')}_${Date.now()}.docx`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        // Generate locally using docx library
        const camDataForDoc = {
          companyData,
          metrics: [
            { label: 'GST Turnover', value: '₹45 Cr' },
            { label: 'Net Worth', value: '₹22 Cr' },
            { label: 'DSCR', value: '1.35x' },
            { label: 'Debt/Equity', value: '2.1x' },
          ],
          fiveCsScores: [
            { label: 'Character', score: 14, max: 20 },
            { label: 'Capacity', score: 11, max: 20 },
            { label: 'Capital', score: 16, max: 20 },
            { label: 'Collateral', score: 12, max: 20 },
            { label: 'Conditions', score: 10, max: 20 }
          ],
          riskFlags: [
            { title: 'GST Revenue Inflation', desc: 'Significant variance detected' },
            { title: 'Active Litigation', desc: 'Pending supplier payment case' }
          ],
          recommendation
        };
        
        await downloadCAMAsDocx(
          camDataForDoc,
          `CAM_${companyData.name.replace(/\s+/g, '_')}_${Date.now()}.docx`
        );
      }
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download CAM. Please try again.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNewAppraisal = () => {
    window.location.reload();
  };

  return (
    <div className="panel active">
      <h2 className="panel-title">Credit Appraisal Memo</h2>
      <p className="panel-subtitle">
        Final recommendation and comprehensive credit assessment report
      </p>

      {loading && (
        <div style={{ padding: '20px', background: 'var(--gold-light)', borderRadius: '2px', marginBottom: '20px' }}>
          Generating CAM report...
        </div>
      )}

      <div className="recommendation-box">
        <div className="rec-verdict">{recommendation.decision}</div>
        <div className="rec-details">
          <div className="rec-item">
            <div className="rec-label">RECOMMENDED LIMIT</div>
            <div className="rec-value">{recommendation.recommendedAmount}</div>
          </div>
          <div className="rec-item">
            <div className="rec-label">INTEREST RATE</div>
            <div className="rec-value">{recommendation.interestRate}</div>
          </div>
          <div className="rec-item">
            <div className="rec-label">TENURE</div>
            <div className="rec-value">{recommendation.tenure}</div>
          </div>
          <div className="rec-item">
            <div className="rec-label">RISK GRADE</div>
            <div className="rec-value">{recommendation.riskGrade}</div>
          </div>
        </div>
        <div className="rec-explanation">
          Based on comprehensive analysis of financial documents, external intelligence, and site
          visit observations, the borrower demonstrates adequate repayment capacity with moderate
          risk factors. The recommended limit of ₹3.2 Cr (reduced from requested ₹5 Cr) accounts
          for GST revenue quality concerns, low capacity utilization, and sector headwinds. Strong
          collateral and clean credit history support conditional approval.
        </div>
        <div className="rec-conditions">
          <div className="rec-conditions-title">SANCTION CONDITIONS</div>
          <ul>
            {recommendation.conditions.map((condition, idx) => (
              <li key={idx}>{condition}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="cam-document">
        <div className="cam-header">
          <h2>CREDIT APPRAISAL MEMO</h2>
          <div style={{ fontSize: '11px', color: 'var(--muted)' }}>
            Date: {new Date().toLocaleDateString('en-IN')} | Ref: CAM/2024/
            {Math.floor(Math.random() * 10000)}
          </div>
        </div>

        <div className="cam-section">
          <div className="cam-section-title">1. BORROWER PROFILE</div>
          <table className="cam-table">
            <tbody>
              <tr>
                <td>Company Name</td>
                <td>{companyData.name}</td>
              </tr>
              <tr>
                <td>CIN</td>
                <td>{companyData.cin}</td>
              </tr>
              <tr>
                <td>PAN</td>
                <td>{companyData.pan}</td>
              </tr>
              <tr>
                <td>Sector</td>
                <td>{companyData.sector}</td>
              </tr>
              <tr>
                <td>Promoters</td>
                <td>{companyData.promoters}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="cam-section">
          <div className="cam-section-title">2. FACILITY REQUEST</div>
          <table className="cam-table">
            <tbody>
              <tr>
                <td>Requested Amount</td>
                <td>₹{(parseInt(companyData.loanAmount) / 10000000).toFixed(1)} Crore</td>
              </tr>
              <tr>
                <td>Purpose</td>
                <td>Working Capital</td>
              </tr>
              <tr>
                <td>Tenure</td>
                <td>12 Months</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="cam-section">
          <div className="cam-section-title">3. FINANCIAL SUMMARY</div>
          <table className="cam-table">
            <tbody>
              <tr>
                <td>GST Turnover</td>
                <td>₹45 Crore</td>
              </tr>
              <tr>
                <td>Net Worth</td>
                <td>₹22 Crore</td>
              </tr>
              <tr>
                <td>DSCR</td>
                <td>1.35x</td>
              </tr>
              <tr>
                <td>Debt/Equity</td>
                <td>2.1x</td>
              </tr>
              <tr>
                <td>Capacity Utilization</td>
                <td>40%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="cam-section">
          <div className="cam-section-title">4. FIVE Cs OF CREDIT</div>
          <table className="cam-table">
            <tbody>
              <tr>
                <td>Character</td>
                <td>14/20 - Moderate concerns due to promoter association with struck-off entity</td>
              </tr>
              <tr>
                <td>Capacity</td>
                <td>11/20 - Low utilization (40%) and sector headwinds impact repayment capacity</td>
              </tr>
              <tr>
                <td>Capital</td>
                <td>16/20 - Adequate net worth and DSCR provide reasonable buffer</td>
              </tr>
              <tr>
                <td>Collateral</td>
                <td>12/20 - Unencumbered property worth ₹18 Cr available for security</td>
              </tr>
              <tr>
                <td>Conditions</td>
                <td>10/20 - Textile sector facing export decline and margin pressure</td>
              </tr>
            </tbody>
          </table>
          <div style={{ marginTop: '12px', fontWeight: 600 }}>
            Total Score: 63/100 (Moderate Risk)
          </div>
        </div>

        <div className="cam-section">
          <div className="cam-section-title">5. RISK ANALYSIS</div>
          <p>
            <strong>Key Concerns:</strong>
          </p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', lineHeight: '1.8' }}>
            <li>GST revenue inflation - 18% variance between GST turnover and bank inflows</li>
            <li>Active litigation for supplier payment default (₹18 lakhs)</li>
            <li>Low capacity utilization at 40% per site visit</li>
            <li>Textile sector facing 8% YoY export decline</li>
            <li>Promoter governance concerns</li>
          </ul>
          <p>
            <strong>Positive Factors:</strong>
          </p>
          <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
            <li>Strong collateral coverage</li>
            <li>Clean CIBIL history with no adverse remarks</li>
            <li>Adequate DSCR of 1.35x</li>
          </ul>
        </div>

        <div className="cam-section">
          <div className="cam-section-title">6. FINAL RECOMMENDATION</div>
          <table className="cam-table">
            <tbody>
              <tr>
                <td>Decision</td>
                <td>
                  <strong>{recommendation.decision}</strong>
                </td>
              </tr>
              <tr>
                <td>Recommended Limit</td>
                <td>{recommendation.recommendedAmount}</td>
              </tr>
              <tr>
                <td>Interest Rate</td>
                <td>{recommendation.interestRate}</td>
              </tr>
              <tr>
                <td>Tenure</td>
                <td>{recommendation.tenure}</td>
              </tr>
              <tr>
                <td>Risk Grade</td>
                <td>{recommendation.riskGrade}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="cam-section">
          <div className="cam-section-title">7. CONDITIONS PRECEDENT</div>
          <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
            {recommendation.conditions.map((condition, idx) => (
              <li key={idx}>{condition}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: '11px', color: 'var(--muted)' }}>
            Prepared by: Intelli-Credit AI Credit Appraisal Engine v2.1
            <br />
            Date: {new Date().toLocaleDateString('en-IN')}
            <br />
            This is an AI-generated credit assessment. Final approval subject to credit committee review.
          </div>
        </div>
      </div>

      <div className="action-buttons">
        <button className="btn btn-gold" onClick={handleDownloadCAM} disabled={loading}>
          📄 Download as Word (.DOCX)
        </button>
        <button className="btn btn-outline" onClick={handlePrint}>
          🖨️ Print / Save as PDF
        </button>
        <button className="btn btn-outline" onClick={handleNewAppraisal}>
          🔄 Start New Appraisal
        </button>
      </div>
    </div>
  );
};

export default CAMOutput;
