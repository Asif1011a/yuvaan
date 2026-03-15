const Case = require('../models/Case');
const { v4: uuidv4 } = require('uuid');
const documentParser = require('../utils/documentParser');
const aiService = require('../services/aiService');

exports.createCase = async (req, res) => {
  try {
    const { companyName, loanAmount, purpose } = req.body;
    const caseId = uuidv4();

    const newCase = new Case({
      caseId,
      companyName,
      loanAmount,
      purpose,
      status: 'draft'
    });

    await newCase.save();
    res.status(201).json({ success: true, data: newCase });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getAllCases = async (req, res) => {
  try {
    const cases = await Case.find().sort({ createdAt: -1 });
    res.json({ success: true, data: cases });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getCaseById = async (req, res) => {
  try {
    const caseData = await Case.findOne({ caseId: req.params.caseId });
    if (!caseData) {
      return res.status(404).json({ success: false, error: 'Case not found' });
    }
    res.json({ success: true, data: caseData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.uploadDocuments = async (req, res) => {
  try {
    const caseData = await Case.findOne({ caseId: req.params.caseId });
    if (!caseData) {
      return res.status(404).json({ success: false, error: 'Case not found' });
    }

    const documents = req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      path: file.path,
      mimetype: file.mimetype,
      size: file.size
    }));

    caseData.documents.push(...documents);
    caseData.status = 'documents_uploaded';
    await caseData.save();

    res.json({ success: true, data: caseData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.ingestData = async (req, res) => {
  try {
    const caseData = await Case.findOne({ caseId: req.params.caseId });
    if (!caseData) {
      return res.status(404).json({ success: false, error: 'Case not found' });
    }

    let extractedText = '';
    const financials = {};

    for (const doc of caseData.documents) {
      const parsed = await documentParser.parseDocument(doc.path, doc.mimetype);
      extractedText += `\n\n--- ${doc.originalName} ---\n${parsed.text}`;
      
      const docFinancials = documentParser.extractFinancialData(parsed.text);
      Object.assign(financials, docFinancials);
    }

    const analysis = await aiService.analyzeDocuments(extractedText, caseData.companyName);

    caseData.ingestedData = {
      financials,
      companyInfo: analysis.companyOverview || {},
      extractedText: extractedText.substring(0, 10000)
    };
    caseData.status = 'data_ingested';
    await caseData.save();

    res.json({ success: true, data: caseData.ingestedData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.conductResearch = async (req, res) => {
  try {
    const caseData = await Case.findOne({ caseId: req.params.caseId });
    if (!caseData) {
      return res.status(404).json({ success: false, error: 'Case not found' });
    }

    const industry = req.body.industry || 'General';
    const researchData = await aiService.conductResearch(
      caseData.companyName,
      industry,
      caseData.ingestedData
    );

    caseData.researchData = {
      companyName: caseData.companyName,
      industry,
      marketPosition: researchData.marketPosition || '',
      competitors: researchData.competitors || [],
      financialHighlights: researchData.financialAnalysis || {},
      newsArticles: researchData.newsArticles || [],
      riskFactors: researchData.riskFactors || [],
      opportunities: researchData.opportunities || []
    };
    caseData.status = 'research_completed';
    await caseData.save();

    res.json({ success: true, data: caseData.researchData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.calculateRiskScore = async (req, res) => {
  try {
    const caseData = await Case.findOne({ caseId: req.params.caseId });
    if (!caseData) {
      return res.status(404).json({ success: false, error: 'Case not found' });
    }

    if (req.body.dueDiligenceNotes) {
      caseData.dueDiligenceNotes = req.body.dueDiligenceNotes;
    }

    const riskScore = await aiService.calculateRiskScore(caseData);

    caseData.riskScore = {
      overallScore: riskScore.overallScore || 0,
      financialHealth: riskScore.financialHealth || 0,
      marketPosition: riskScore.marketPosition || 0,
      managementQuality: riskScore.managementQuality || 0,
      industryRisk: riskScore.industryRisk || 0,
      recommendation: riskScore.recommendation || 'Pending',
      reasoning: riskScore.reasoning || ''
    };
    caseData.status = 'scored';
    await caseData.save();

    res.json({ success: true, data: caseData.riskScore });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.generateCAM = async (req, res) => {
  try {
    const caseData = await Case.findOne({ caseId: req.params.caseId });
    if (!caseData) {
      return res.status(404).json({ success: false, error: 'Case not found' });
    }

    const camContent = await aiService.generateCAM(caseData);

    caseData.camReport = {
      content: camContent,
      generatedAt: new Date()
    };
    caseData.status = 'cam_generated';
    await caseData.save();

    res.json({ success: true, data: caseData.camReport });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.updateCase = async (req, res) => {
  try {
    const caseData = await Case.findOne({ caseId: req.params.caseId });
    if (!caseData) {
      return res.status(404).json({ success: false, error: 'Case not found' });
    }

    Object.assign(caseData, req.body);
    await caseData.save();

    res.json({ success: true, data: caseData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.deleteCase = async (req, res) => {
  try {
    const caseData = await Case.findOneAndDelete({ caseId: req.params.caseId });
    if (!caseData) {
      return res.status(404).json({ success: false, error: 'Case not found' });
    }
    res.json({ success: true, message: 'Case deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
