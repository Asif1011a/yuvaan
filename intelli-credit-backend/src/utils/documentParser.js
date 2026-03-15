const fs = require('fs').promises;
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const xlsx = require('xlsx');

class DocumentParser {
  async parseDocument(filePath, mimetype) {
    try {
      if (mimetype === 'application/pdf') {
        return await this.parsePDF(filePath);
      } else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        return await this.parseDOCX(filePath);
      } else if (mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
                 mimetype === 'application/vnd.ms-excel') {
        return await this.parseExcel(filePath);
      } else if (mimetype === 'text/plain') {
        return await this.parseText(filePath);
      }
      return { text: '', error: 'Unsupported file type' };
    } catch (error) {
      console.error('Error parsing document:', error);
      return { text: '', error: error.message };
    }
  }

  async parsePDF(filePath) {
    const dataBuffer = await fs.readFile(filePath);
    const data = await pdf(dataBuffer);
    return { text: data.text, pages: data.numpages };
  }

  async parseDOCX(filePath) {
    const result = await mammoth.extractRawText({ path: filePath });
    return { text: result.value };
  }

  async parseExcel(filePath) {
    const workbook = xlsx.readFile(filePath);
    let text = '';
    workbook.SheetNames.forEach(sheetName => {
      const sheet = workbook.Sheets[sheetName];
      text += `\n--- Sheet: ${sheetName} ---\n`;
      text += xlsx.utils.sheet_to_csv(sheet);
    });
    return { text };
  }

  async parseText(filePath) {
    const text = await fs.readFile(filePath, 'utf-8');
    return { text };
  }

  extractFinancialData(text) {
    const financials = {
      revenue: this.extractMetric(text, ['revenue', 'sales', 'turnover']),
      profit: this.extractMetric(text, ['profit', 'net income', 'earnings']),
      assets: this.extractMetric(text, ['total assets', 'assets']),
      liabilities: this.extractMetric(text, ['total liabilities', 'liabilities']),
      equity: this.extractMetric(text, ['equity', 'shareholders equity'])
    };
    return financials;
  }

  extractMetric(text, keywords) {
    const lines = text.split('\n');
    for (const keyword of keywords) {
      for (const line of lines) {
        if (line.toLowerCase().includes(keyword)) {
          const numbers = line.match(/[\d,]+\.?\d*/g);
          if (numbers && numbers.length > 0) {
            return parseFloat(numbers[0].replace(/,/g, ''));
          }
        }
      }
    }
    return null;
  }
}

module.exports = new DocumentParser();
