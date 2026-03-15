import React, { useState, useEffect } from 'react';
import './App.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import HeroStrip from './components/HeroStrip';
import StepsBar from './components/StepsBar';
import Sidebar from './components/Sidebar';
import DataIngestor from './components/DataIngestor';
import ResearchAgent from './components/ResearchAgent';
import RiskScoring from './components/RiskScoring';
import CAMOutput from './components/CAMOutput';
import creditService from './services/creditService';
import { smoothScrollToTop } from './utils/scrollUtils';

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [caseId, setCaseId] = useState(null);
  const [companyData, setCompanyData] = useState({
    name: 'Rajesh Textiles Pvt. Ltd.',
    cin: 'U17110MH2015PTC123456',
    pan: 'AABCR1234F',
    sector: 'Textile Manufacturing',
    loanAmount: '50000000',
    promoters: 'Rajesh Kumar, Priya Kumar'
  });
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [dueDiligenceNotes, setDueDiligenceNotes] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [researchFindings, setResearchFindings] = useState([]);
  const [riskScoreData, setRiskScoreData] = useState(null);
  const [camData, setCamData] = useState(null);
  const [loading, setLoading] = useState(false);

  const steps = [
    { id: 0, label: 'Data Ingestor', component: DataIngestor },
    { id: 1, label: 'Research Agent', component: ResearchAgent },
    { id: 2, label: 'Risk Scoring', component: RiskScoring },
    { id: 3, label: 'CAM Output', component: CAMOutput }
  ];

  const handleStepChange = (stepId) => {
    if (stepId <= currentStep || completedSteps.includes(stepId)) {
      setCurrentStep(stepId);
      // Smooth scroll to top with custom speed (800ms)
      smoothScrollToTop(800);
    }
  };

  const handleNextStep = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      // Smooth scroll to top with custom speed (800ms)
      smoothScrollToTop(800);
    }
  };

  const handleFileUpload = async (docType, file) => {
    try {
      setLoading(true);
      
      // If no case created yet, create one
      if (!caseId) {
        const newCase = await creditService.createCase(companyData);
        setCaseId(newCase.caseId);
        toast.success('Case created successfully');
      }

      // Upload file to backend
      const result = await creditService.uploadDocument(caseId, docType, file);
      setUploadedFiles({ ...uploadedFiles, [docType]: file });
      toast.success(`${docType} uploaded successfully`);
      
      setLoading(false);
      return result;
    } catch (error) {
      setLoading(false);
      toast.error(`Failed to upload ${docType}: ${error.message}`);
      console.error('Upload error:', error);
    }
  };

  const handleCompanyDataChange = (field, value) => {
    setCompanyData({ ...companyData, [field]: value });
  };

  const handleAddNote = async (note) => {
    try {
      if (caseId) {
        await creditService.addDueDiligenceNote(caseId, note);
      }
      setDueDiligenceNotes([...dueDiligenceNotes, note]);
      toast.success('Note added');
    } catch (error) {
      toast.error('Failed to add note');
      console.error('Add note error:', error);
    }
  };

  const runDataIngestion = async () => {
    try {
      setLoading(true);
      const result = await creditService.runIngestion(caseId);
      setExtractedData(result);
      toast.success('Data ingestion completed');
      setLoading(false);
      return result;
    } catch (error) {
      setLoading(false);
      toast.error('Ingestion failed');
      console.error('Ingestion error:', error);
    }
  };

  const runResearchAgent = async () => {
    try {
      setLoading(true);
      const result = await creditService.runResearch(caseId);
      setResearchFindings(result.findings || []);
      toast.success('Research completed');
      setLoading(false);
      return result;
    } catch (error) {
      setLoading(false);
      toast.error('Research failed');
      console.error('Research error:', error);
    }
  };

  const calculateRiskScore = async () => {
    try {
      setLoading(true);
      const result = await creditService.calculateRiskScore(caseId);
      setRiskScoreData(result);
      toast.success('Risk score calculated');
      setLoading(false);
      return result;
    } catch (error) {
      setLoading(false);
      toast.error('Risk calculation failed');
      console.error('Risk score error:', error);
    }
  };

  const generateCAMReport = async () => {
    try {
      setLoading(true);
      const result = await creditService.generateCAM(caseId);
      setCamData(result);
      toast.success('CAM generated');
      setLoading(false);
      return result;
    } catch (error) {
      setLoading(false);
      toast.error('CAM generation failed');
      console.error('CAM error:', error);
    }
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="app">
      <ToastContainer position="top-right" autoClose={3000} />
      <Header />
      <HeroStrip />
      <StepsBar
        steps={steps}
        currentStep={currentStep}
        completedSteps={completedSteps}
        onStepChange={handleStepChange}
      />
      <div className="main">
        <div className="content-area">
          <CurrentStepComponent
            caseId={caseId}
            companyData={companyData}
            uploadedFiles={uploadedFiles}
            dueDiligenceNotes={dueDiligenceNotes}
            processing={processing}
            loading={loading}
            extractedData={extractedData}
            researchFindings={researchFindings}
            riskScoreData={riskScoreData}
            camData={camData}
            onFileUpload={handleFileUpload}
            onCompanyDataChange={handleCompanyDataChange}
            onAddNote={handleAddNote}
            onNextStep={handleNextStep}
            setProcessing={setProcessing}
            runDataIngestion={runDataIngestion}
            runResearchAgent={runResearchAgent}
            calculateRiskScore={calculateRiskScore}
            generateCAMReport={generateCAMReport}
          />
        </div>
        <Sidebar
          companyData={companyData}
          currentStep={currentStep}
          uploadedFiles={uploadedFiles}
          caseId={caseId}
        />
      </div>
    </div>
  );
}

export default App;
