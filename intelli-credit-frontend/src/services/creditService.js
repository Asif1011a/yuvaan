import api from './api';

const creditService = {
  // Create new credit appraisal case
  createCase: async (companyData) => {
    const response = await api.post('/cases', {
      companyName: companyData.name,
      loanAmount: parseInt(companyData.loanAmount),
      purpose: `Loan for ${companyData.sector}`,
      cin: companyData.cin,
      pan: companyData.pan,
      sector: companyData.sector,
      promoters: companyData.promoters
    });
    return response.data.data;
  },

  // Upload document
  uploadDocument: async (caseId, docType, file) => {
    const formData = new FormData();
    formData.append('documents', file);

    const response = await api.post(`/cases/${caseId}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Run data ingestion pipeline
  runIngestion: async (caseId) => {
    const response = await api.post(`/cases/${caseId}/ingest`);
    return response.data;
  },

  // Get extraction results
  getExtractionResults: async (caseId) => {
    const response = await api.get(`/cases/${caseId}/extraction`);
    return response.data;
  },

  // Run research agent
  runResearch: async (caseId) => {
    const response = await api.post(`/cases/${caseId}/research`);
    return response.data;
  },

  // Get research findings
  getResearchFindings: async (caseId) => {
    const response = await api.get(`/cases/${caseId}/research`);
    return response.data;
  },

  // Add due diligence note
  addDueDiligenceNote: async (caseId, note) => {
    const response = await api.post(`/cases/${caseId}/notes`, { note });
    return response.data;
  },

  // Calculate risk score
  calculateRiskScore: async (caseId) => {
    const response = await api.post(`/cases/${caseId}/score`);
    return response.data;
  },

  // Get risk score
  getRiskScore: async (caseId) => {
    const response = await api.get(`/cases/${caseId}/score`);
    return response.data;
  },

  // Generate CAM
  generateCAM: async (caseId) => {
    const response = await api.post(`/cases/${caseId}/cam`);
    return response.data;
  },

  // Download CAM as DOCX
  downloadCAM: async (caseId) => {
    const response = await api.get(`/cases/${caseId}/cam/download`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Get case details
  getCase: async (caseId) => {
    const response = await api.get(`/cases/${caseId}`);
    return response.data;
  },

  // Update case
  updateCase: async (caseId, data) => {
    const response = await api.put(`/cases/${caseId}`, data);
    return response.data;
  },
};

export default creditService;
