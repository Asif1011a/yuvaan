const express = require('express');
const router = express.Router();
const caseController = require('../controllers/caseController');
const upload = require('../middleware/upload');

router.post('/cases', caseController.createCase);
router.get('/cases', caseController.getAllCases);
router.get('/cases/:caseId', caseController.getCaseById);
router.put('/cases/:caseId', caseController.updateCase);
router.delete('/cases/:caseId', caseController.deleteCase);

router.post('/cases/:caseId/upload', upload.array('documents', 10), caseController.uploadDocuments);
router.post('/cases/:caseId/ingest', caseController.ingestData);
router.post('/cases/:caseId/research', caseController.conductResearch);
router.post('/cases/:caseId/score', caseController.calculateRiskScore);
router.post('/cases/:caseId/cam', caseController.generateCAM);

module.exports = router;
