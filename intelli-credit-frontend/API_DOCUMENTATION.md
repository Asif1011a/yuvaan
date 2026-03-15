# Backend API Integration Guide

## Overview
This document describes the API endpoints your backend friend needs to implement for the Intelli-Credit frontend to work.

## Base URL
```
http://localhost:5000/api
```

Configure this in `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## API Endpoints

### 1. Create Case
**POST** `/cases`

Creates a new credit appraisal case.

**Request Body:**
```json
{
  "name": "Rajesh Textiles Pvt. Ltd.",
  "cin": "U17110MH2015PTC123456",
  "pan": "AABCR1234F",
  "sector": "Textile Manufacturing",
  "loanAmount": "50000000",
  "promoters": "Rajesh Kumar, Priya Kumar"
}
```

**Response:**
```json
{
  "caseId": "CASE_12345",
  "status": "created",
  "message": "Case created successfully"
}
```

---

### 2. Upload Document
**POST** `/documents/upload`

Uploads a document for processing.

**Request:** `multipart/form-data`
- `file`: File (PDF, Excel, CSV)
- `docType`: String (annual_report, gst_returns, bank_statements, itr_filing)
- `caseId`: String

**Response:**
```json
{
  "documentId": "DOC_67890",
  "docType": "annual_report",
  "fileName": "annual_report.pdf",
  "status": "uploaded",
  "message": "Document uploaded successfully"
}
```

---

### 3. Run Data Ingestion
**POST** `/cases/:caseId/ingest`

Triggers document processing and data extraction.

**Response:**
```json
{
  "status": "completed",
  "extractedData": {
    "revenue": "45 Cr",
    "netWorth": "22 Cr",
    "dscr": "1.35x",
    "debtEquity": "2.1x",
    "gstTurnover": "45 Cr",
    "bankInflows": "38 Cr",
    "capacityUtilization": "40%"
  },
  "message": "Data ingestion completed"
}
```

---

### 4. Get Extraction Results
**GET** `/cases/:caseId/extraction`

Retrieves extracted data from documents.

**Response:**
```json
{
  "caseId": "CASE_12345",
  "extractedData": {
    "financialMetrics": {...},
    "gstData": {...},
    "bankStatements": {...}
  }
}
```

---

### 5. Run Research Agent
**POST** `/cases/:caseId/research`

Triggers external research (news, MCA, eCourts, etc.).

**Response:**
```json
{
  "status": "completed",
  "findings": [
    {
      "id": 1,
      "title": "GST Scrutiny Notice Issued",
      "risk": "high",
      "type": "high-risk",
      "content": "Company received GST scrutiny notice...",
      "source": "GST Portal, Economic Times"
    }
  ]
}
```

---

### 6. Get Research Findings
**GET** `/cases/:caseId/research`

Retrieves research findings.

**Response:**
```json
{
  "caseId": "CASE_12345",
  "findings": [...]
}
```

---

### 7. Add Due Diligence Note
**POST** `/cases/:caseId/notes`

Adds a due diligence observation.

**Request Body:**
```json
{
  "note": "Factory operating at 40% capacity"
}
```

**Response:**
```json
{
  "noteId": "NOTE_123",
  "message": "Note added successfully"
}
```

---

### 8. Calculate Risk Score
**POST** `/cases/:caseId/score`

Calculates Five Cs risk score.

**Response:**
```json
{
  "status": "completed",
  "fiveCsScores": [
    { "label": "Character", "score": 14, "max": 20, "level": "medium" },
    { "label": "Capacity", "score": 11, "max": 20, "level": "low" },
    { "label": "Capital", "score": 16, "max": 20, "level": "high" },
    { "label": "Collateral", "score": 12, "max": 20, "level": "medium" },
    { "label": "Conditions", "score": 10, "max": 20, "level": "low" }
  ],
  "metrics": [
    { "label": "DSCR", "value": "1.35x", "status": "positive" },
    { "label": "Net Worth", "value": "₹22 Cr", "status": "positive" }
  ],
  "riskFlags": [
    {
      "title": "GST Revenue Inflation",
      "impact": "-₹5 Cr limit",
      "level": "high",
      "desc": "Significant variance detected"
    }
  ],
  "totalScore": 63,
  "maxScore": 100,
  "riskGrade": "Moderate"
}
```

---

### 9. Get Risk Score
**GET** `/cases/:caseId/score`

Retrieves calculated risk score.

**Response:** Same as Calculate Risk Score

---

### 10. Generate CAM
**POST** `/cases/:caseId/cam`

Generates Credit Appraisal Memo.

**Response:**
```json
{
  "status": "completed",
  "camData": {
    "decision": "Conditional Approval",
    "recommendedAmount": "₹3.2 Crore",
    "interestRate": "Repo + 3.25%",
    "tenure": "12 Months",
    "riskGrade": "Moderate",
    "conditions": [
      "Quarterly stock statements mandatory",
      "Collateral top-up to maintain 150% coverage"
    ]
  }
}
```

---

### 11. Download CAM as DOCX
**GET** `/cases/:caseId/cam/download`

Downloads CAM as Word document.

**Response:** Binary file (application/vnd.openxmlformats-officedocument.wordprocessingml.document)

---

### 12. Get Case Details
**GET** `/cases/:caseId`

Retrieves complete case information.

**Response:**
```json
{
  "caseId": "CASE_12345",
  "companyData": {...},
  "uploadedDocuments": [...],
  "extractedData": {...},
  "researchFindings": [...],
  "dueDiligenceNotes": [...],
  "riskScore": {...},
  "camData": {...},
  "status": "completed",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T12:45:00Z"
}
```

---

### 13. Update Case
**PUT** `/cases/:caseId`

Updates case information.

**Request Body:**
```json
{
  "name": "Updated Company Name",
  "loanAmount": "60000000"
}
```

**Response:**
```json
{
  "caseId": "CASE_12345",
  "message": "Case updated successfully"
}
```

---

## Error Responses

All endpoints should return errors in this format:

```json
{
  "error": true,
  "message": "Error description",
  "code": "ERROR_CODE",
  "details": {}
}
```

**HTTP Status Codes:**
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error

---

## CORS Configuration

Backend should allow CORS from frontend origin:

```javascript
// Example for Express.js
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

---

## File Upload Limits

- Max file size: 50 MB
- Allowed formats: PDF, XLSX, CSV, XLS
- Multiple files per case allowed

---

## Authentication (Optional)

If implementing auth:

**Headers:**
```
Authorization: Bearer <token>
```

Frontend will automatically include this if token is stored in localStorage.

---

## Testing Endpoints

Use tools like:
- Postman
- Thunder Client (VS Code)
- curl

Example curl command:
```bash
curl -X POST http://localhost:5000/api/cases \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Company","cin":"U12345","pan":"ABCDE1234F","sector":"Manufacturing","loanAmount":"10000000","promoters":"John Doe"}'
```

---

## Frontend Integration Status

✅ API service layer created (`src/services/api.js`, `src/services/creditService.js`)
✅ All components updated to call APIs
✅ Loading states implemented
✅ Error handling with toast notifications
✅ File upload with FormData
✅ DOCX generation (local fallback if backend not available)

---

## Development Mode

Frontend works in two modes:

1. **With Backend**: Full functionality with real API calls
2. **Without Backend**: Uses default/demo data for UI testing

To test without backend, the app will gracefully fall back to demo data.

---

## Next Steps for Backend Developer

1. Implement all endpoints listed above
2. Set up document processing pipeline (OCR, PDF parsing)
3. Implement research agent (web scraping, news APIs)
4. Create risk scoring algorithm
5. Implement CAM generation (use python-docx or similar)
6. Add database for storing cases
7. Test with frontend using Postman first
8. Deploy backend and update REACT_APP_API_URL

---

## Questions?

Contact frontend developer for clarification on any endpoint requirements.
