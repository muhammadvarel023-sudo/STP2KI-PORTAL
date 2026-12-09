import fs from "node:fs";
import path from "node:path";
import { DUMMY_DOCUMENTS } from "../src/lib/dummy-documents";

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxLen = 78): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length > maxLen) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = (current + " " + word).trim();
    }
  }
  if (current) lines.push(current);
  return lines;
}

function formatRupiah(val: number): string {
  return "Rp " + val.toLocaleString("id-ID");
}

function buildPdf(
  lines: { text: string; size: number; bold?: boolean }[],
): Buffer {
  const streamParts: string[] = ["BT"];
  let y = 760;
  for (const line of lines) {
    const font = line.bold ? "/F2" : "/F1";
    streamParts.push(`${font} ${line.size} Tf`);
    streamParts.push(`1 0 0 1 54 ${y} Tm`);
    streamParts.push(`(${escapePdfText(line.text)}) Tj`);
    y -= line.size + 8;
  }
  streamParts.push("ET");
  const stream = streamParts.join("\n");

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefPos = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(pdf, "utf8");
}

const outDir = path.join(process.cwd(), "public", "dokumen");
fs.mkdirSync(outDir, { recursive: true });

for (const doc of DUMMY_DOCUMENTS) {
  const filename = path.basename(doc.file_url);
  const lines: { text: string; size: number; bold?: boolean }[] = [
    {
      text: "STP2KI - DOKUMEN ANGGARAN DUMMY (PROTOTIPE PKN)",
      size: 11,
      bold: true,
    },
    {
      text: "Bukan dokumen resmi instansi pemerintah. Hanya untuk simulasi.",
      size: 10,
    },
    {
      text: "--------------------------------------------------------------------------",
      size: 10,
    },
    ...wrapText(doc.title, 56).map((l) => ({
      text: l,
      size: 15,
      bold: true,
    })),
    { text: " ", size: 8 },
    { text: `Instansi (Fiktif) : ${doc.agency}`, size: 11 },
    { text: `Tahun Anggaran    : ${doc.year}`, size: 11 },
    { text: `Kategori Pengadaan: ${doc.category.toUpperCase()}`, size: 11 },
    {
      text: `Nilai Anggaran    : ${formatRupiah(doc.amount_idr)}`,
      size: 11,
      bold: true,
    },
    { text: " ", size: 8 },
    { text: "Ringkasan Paket Pengadaan:", size: 12, bold: true },
    ...wrapText(doc.description, 78).map((l) => ({ text: l, size: 11 })),
    { text: " ", size: 10 },
    { text: "Catatan Verifikasi Simulasi:", size: 12, bold: true },
    {
      text: "Dokumen ini disediakan untuk menguji fitur pencarian, pratinjau PDF,",
      size: 10,
    },
    {
      text: "dan rujukan pengaduan pada prototipe Portal Transparansi STP2KI.",
      size: 10,
    },
  ];
  fs.writeFileSync(path.join(outDir, filename), buildPdf(lines));
}

console.log(
  `Generated ${DUMMY_DOCUMENTS.length} dummy PDFs in public/dokumen`,
);
