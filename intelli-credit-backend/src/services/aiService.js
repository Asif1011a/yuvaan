const OpenAI = require('openai');

class AIService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }

  async analyzeDocuments(extractedText, companyName) {
    const prompt = `Analyze the following documents for ${companyName} and extract key information:

${extractedText}

Provide a structured analysis including:
1. Company overview
2. Financial highlights
3. Business model
4. Key risks identified
5. Strengths and opportunities

Format the response as JSON.`;

    const response = await this.openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content);
  }

  async conductResearch(companyName, industry, extractedData) {
    const prompt = `Conduct comprehensive research on ${companyName} in the ${industry} industry.

Based on the following extracted data:
${JSON.stringify(extractedData, null, 2)}

Provide detailed research including:
1. Market position and competitive landscape
2. Industry trends and outlook
3. Key competitors
4. Risk factors
5. Growth opportunities
6. Financial analysis insights

Format as JSON with structured data.`;

    const response = await this.openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content);
  }

  async calculateRiskScore(caseData) {
    const prompt = `As a credit risk analyst, evaluate the following loan application and provide a comprehensive risk score:

Company: ${caseData.companyName}
Loan Amount: ${caseData.loanAmount}
Purpose: ${caseData.purpose}

Financial Data:
${JSON.stringify(caseData.ingestedData?.financials, null, 2)}

Research Findings:
${JSON.stringify(caseData.researchData, null, 2)}

Due Diligence Notes:
${caseData.dueDiligenceNotes || 'None provided'}

Provide:
1. Overall risk score (0-100, where 100 is lowest risk)
2. Financial health score (0-100)
3. Market position score (0-100)
4. Management quality score (0-100)
5. Industry risk score (0-100)
6. Recommendation (Approve/Conditional Approve/Reject)
7. Detailed reasoning

Format as JSON.`;

    const response = await this.openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content);
  }

  async generateCAM(caseData) {
    const prompt = `Generate a comprehensive Credit Appraisal Memorandum (CAM) for the following loan application:

Company: ${caseData.companyName}
Loan Amount: ₹${caseData.loanAmount?.toLocaleString('en-IN')}
Purpose: ${caseData.purpose}

Financial Data:
${JSON.stringify(caseData.ingestedData?.financials, null, 2)}

Research Findings:
${JSON.stringify(caseData.researchData, null, 2)}

Risk Assessment:
${JSON.stringify(caseData.riskScore, null, 2)}

Due Diligence Notes:
${caseData.dueDiligenceNotes || 'None provided'}

Generate a professional CAM report with the following sections:
1. Executive Summary
2. Company Background
3. Financial Analysis
4. Market & Industry Analysis
5. Risk Assessment
6. Loan Structure & Terms
7. Collateral & Security
8. Recommendation

Format as JSON with each section as a key.`;

    const response = await this.openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content);
  }
}

module.exports = new AIService();
