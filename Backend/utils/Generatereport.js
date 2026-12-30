
const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");
const fs = require("fs");

const generatePDF = (survey, responses, outputPath) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const stream = fs.createWriteStream(outputPath);

    doc.pipe(stream);
    doc.fontSize(20).text("Survey Analytics Report");
    doc.moveDown();
    doc.fontSize(14).text(`Survey: ${survey.title}`);
    doc.text(`Total Responses: ${responses.length}`);
    doc.moveDown();

    responses.forEach((response, index) => {
      doc.fontSize(12).text(`Response ${index + 1}`);

      response.answers.forEach(answer => {
        const value = Array.isArray(answer.answer)
          ? answer.answer.join(", ")
          : String(answer.answer);

        doc.text(`${answer.questionText}: ${value}`);
      });

      doc.moveDown();
    });

    doc.end();

    stream.on("finish", resolve);
    stream.on("error", reject);
  });
};

const generateExcel = async (survey, responses, outputPath) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Responses");

  sheet.columns = [
    { header: "Response ID", key: "id", width: 25 },
    { header: "Submitted At", key: "date", width: 25 },
    ...survey.questions.map((q, index) => ({
      header: q.questionText,
      key: `q${index}`,
      width: 30
    }))
  ];

  responses.forEach(response => {
    const row = {
      id: response._id.toString(),
      date: response.submittedAt
    };

    survey.questions.forEach((question, index) => {
      const answer = response.answers.find(
        item => item.questionId === question.questionId
      );

      row[`q${index}`] = answer
        ? Array.isArray(answer.answer)
          ? answer.answer.join(", ")
          : String(answer.answer)
        : "";
    });

    sheet.addRow(row);
  });

  await workbook.xlsx.writeFile(outputPath);
};

module.exports = { generatePDF, generateExcel };
