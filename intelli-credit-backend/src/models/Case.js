const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  filename: String,
  originalName: String,
  path: String,
  mimetype: String,
  size: Number,
  uploadedAt: { type: Date, default: Date.now }
});

const researchDataSchema = new mongoose.Schema({
  companyName: String,
  industry: String,
  marketPosition: String,
  competitors: [String],
  financialHighlights: Object,
  newsArticles: [Object],
  riskFactors: [String],
  opportunities: [String]
});

const riskScoreSchema = new mongoose.Schema({
  overallScore: Number,
  financialHealth: Number,
  marketPosition: Number,
  managementQuality: Number,
  industryRisk: Number,
  recommendation: String,
  reasoning: String
});

const caseSchema = new mongoose.Schema({
  caseId: { type: String, required: true, unique: true },
  companyName: String,
  loanAmount: Number,
  purpose: String,
  status: { 
    type: String, 
    enum: ['draft', 'documents_uploaded', 'data_ingested', 'research_completed', 'scored', 'cam_generated'],
    default: 'draft'
  },
  documents: [documentSchema],
  ingestedData: {
    financials: Object,
    companyInfo: Object,
    legalDocuments: Object,
    extractedText: String
  },
  researchData: researchDataSchema,
  riskScore: riskScoreSchema,
  dueDiligenceNotes: String,
  camReport: {
    content: Object,
    generatedAt: Date
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

caseSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Case', caseSchema);
