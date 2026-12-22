// Genera tests/out/prueba.pdf (3 páginas con texto, formas y un campo de formulario) con pdf-lib local.
const fs = require('fs'), path = require('path');
const { PDFDocument, StandardFonts, rgb } = require(path.join(__dirname, '..', 'vendor', 'pdf-lib.min.js'));
(async () => {
  const doc = await PDFDocument.create();
  const f = await doc.embedFont(StandardFonts.Helvetica);
  const form = doc.getForm();
  for (let i = 1; i <= 3; i++) {
    const p = doc.addPage([595, 842]);
    p.drawText('Página de prueba ' + i, { x: 60, y: 760, size: 28, font: f, color: rgb(0.1, 0.1, 0.3) });
    p.drawText('Texto de ejemplo para buscar, editar y hacer OCR. Hola mundo ' + i, { x: 60, y: 700, size: 14, font: f });
    p.drawRectangle({ x: 60, y: 400, width: 200, height: 120, color: rgb(0.9, 0.3, 0.3) });
    if (i === 1) { const t = form.createTextField('nombre'); t.addToPage(p, { x: 60, y: 300, width: 200, height: 24 }); }
  }
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'out', 'prueba.pdf'), await doc.save());
  console.log('ok');
})();
