# Intelli-Credit API Documentation

Base URL: `http://localhost:5000/api`

## Authentication
Currently no authentication required (add JWT in production)

---

## Endpoints

### 1. Health Check
**GET** `/health`

Response:
```json
{
  "status": "OK",
  "message": "Intelli-Credit Backend is running"
}
```

---

### 2. Create Case
**POST** `/cases`

Request Body:
```json
{
  "companyName": "ABC Corp Ltd",
  "loanAmount": 10000000,
  "purpose": "Working capital"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "caseId": "uuid-here",
    "companyName": "ABC Corp Ltd",
    "loanAmount": 10000000,
    "purpose": "Working capital",
    "status": "draft",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 3. Get All Cases
**GET** `/cases`

Response:
```json
{
  "success": true,
  "data": [
    {
      "caseId": "uuid-1",
      "companyName": "ABC Corp",
      "status": "draft",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### 4. Get Case by ID
**GET** `/cases/:caseId`

Response:
```json
{
  "success": true,
  "data": {
    "caseId": "uuid-here",
    "companyName": "ABC Corp Ltd",
    "documents": [],
    "ingestedData": {},
    "researchData": {},
    "riskScore": {},
    "camReport": {}
  }
}
```

---

### 5. Update Case
**PUT** `/cases/:caseId`

Request Body:
```json
{
  "dueDiligenceNotes": "Additional notes here",
  "companyName": "Updated Name"
}
```

Response:
```json
{
  "success": true,
  "data": { /* updated case object */ }
}
```

---

### 6. Delete Case
**DELETE** `/cases/:caseId`

Response:
```json
{
  "success": true,
  "message": "Case deleted successfully"
}
```

---

### 7. Upload Documents
**POST** `/cases/:caseId/upload`

Content-Type: `multipart/form-data`

Form Data:
- `documents`: File[] (max 10 files, 10MB each)

Supported formats: PDF, DOCX, XLSX, TXT

Response:
```json
{
  "success": true,
  "data": {
    "caseId": "uuid-here",
    "documents": [
      {
        "filename": "1234567890-document.pdf",
        "originalName": "document.pdf",
        "mimetype": "application/pdf",
        "size": 1024000,
        "uploadedAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "status": "documents_uploaded"
  }
}
```

---

### 8. Ingest Data
**POST** `/cases/:caseId/ingest`

Processes uploaded documents, extracts text and financial data using AI.

Response:
```json
{
  "success": true,
  "data": {
    "financials": {
      "revenue": 50000000,
      "profit": 5000000,
      "assets": 100000000,
      "liabilities": 40000000,
      "equity": 60000000
    },
    "companyInfo": {
      "overview": "Company description...",
      "businessModel": "Details...",
      "keyRisks": ["Risk 1", "Risk 2"]
    },
    "extractedText": "Full text from documents..."
  }
}
```

---

### 9. Conduct Research
**POST** `/cases/:caseId/research`

Request Body:
```json
{
  "industry": "Manufacturing"
}
```

Uses AI to research company, industry, competitors, and market position.

Response:
```json
{
  "success": true,
  "data": {
    "companyName": "ABC Corp Ltd",
    "industry": "Manufacturing",
    "marketPosition": "Leading player in segment...",
    "competitors": ["Competitor 1", "Competitor 2"],
    "financialHighlights": {
      "revenueGrowth": "15% YoY",
      "profitMargin": "10%"
    },
    "riskFactors": ["Market volatility", "Raw material costs"],
    "opportunities": ["Export potential", "New product lines"]
  }
}
```

---

### 10. Calculate Risk Score
**POST** `/cases/:caseId/score`

Request Body (optional):
```json
{
  "dueDiligenceNotes": "Notes from analyst review"
}
```

Uses AI to calculate comprehensive risk scores.

Response:
```json
{
  "success": true,
  "data": {
    "overallScore": 75,
    "financialHealth": 80,
    "marketPosition": 70,
    "managementQuality": 75,
    "industryRisk": 65,
    "recommendation": "Approve",
    "reasoning": "Strong financials with stable market position..."
  }
}
```

---

### 11. Generate CAM
**POST** `/cases/:caseId/cam`

Generates comprehensive Credit Appraisal Memorandum using AI.

Response:
```json
{
  "success": true,
  "data": {
    "content": {
      "executiveSummary": "...",
      "companyBackground": "...",
      "financialAnalysis": "...",
      "marketAnalysis": "...",
      "riskAssessment": "...",
      "loanStructure": "...",
      "collateral": "...",
      "recommendation": "..."
    },
    "generatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## Error Responses

All errors follow this format:
```json
{
  "success": false,
  "error": "Error message here"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

---

## Workflow

1. Create case → `POST /cases`
2. Upload documents → `POST /cases/:caseId/upload`
3. Ingest data → `POST /cases/:caseId/ingest`
4. Conduct research → `POST /cases/:caseId/research`
5. Calculate risk score → `POST /cases/:caseId/score`
6. Generate CAM → `POST /cases/:caseId/cam`

Each step updates the case `status` field:
- `draft` → `documents_uploaded` → `data_ingested` → `research_completed` → `scored` → `cam_generated`
