import { Document, Packer, Paragraph, TextRun, Table, TableCell, TableRow, HeadingLevel, AlignmentType, WidthType, BorderStyle } from 'docx';
import { saveAs } from 'file-saver';

export const generateCAMDocument = async (camData) => {
  const { companyData, metrics, fiveCsScores, riskFlags, recommendation } = camData;

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: 'CREDIT APPRAISAL MEMO',
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
          }),
          new Paragraph({
            children: [new TextRun({ text: `Date: ${new Date().toLocaleDateString('en-IN')}`, size: 20 })],
            spacing: { after: 200 },
          }),
          new Paragraph({
            text: 'EXECUTIVE SUMMARY',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          createTableFromData([
            ['Borrower', companyData.name],
            ['Sector', companyData.sector],
            ['Recommended Amount', recommendation.recommendedAmount],
            ['Decision', recommendation.decision],
            ['Risk Grade', recommendation.riskGrade],
          ]),
          new Paragraph({
            text: '1. BORROWER PROFILE',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          createTableFromData([
            ['Company Name', companyData.name],
            ['CIN', companyData.cin],
            ['PAN', companyData.pan],
            ['Sector', companyData.sector],
          ]),
          new Paragraph({
            text: '2. FIVE Cs OF CREDIT',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          createTableFromData(fiveCsScores.map((s) => [s.label, `${s.score}/${s.max}`])),
        ],
      },
    ],
  });

  return doc;
};

const createTableFromData = (data) => {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: data.map(
      ([key, value]) =>
        new TableRow({
          children: [
            new TableCell({
              children: [new Paragraph({ children: [new TextRun({ text: key, bold: true })] })],
              width: { size: 40, type: WidthType.PERCENTAGE },
              shading: { fill: 'EDE9DF' },
            }),
            new TableCell({
              children: [new Paragraph(value)],
              width: { size: 60, type: WidthType.PERCENTAGE },
            }),
          ],
        })
    ),
  });
};

export const downloadCAMAsDocx = async (camData, filename) => {
  const doc = await generateCAMDocument(camData);
  const blob = await Packer.toBlob(doc);
  saveAs(blob, filename);
};
