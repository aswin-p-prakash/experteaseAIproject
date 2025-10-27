// mock OCR helper - replace with real OCR later (Tesseract / OCR.space / server-side)
export const mockExtractMedicines = async (file) => {
  // simulate some delay
  await new Promise((res) => setTimeout(res, 1200));

  // Very simple heuristic mock. In real usage you'd send file to OCR & NLP to extract names/doses.
  return ["Paracetamol 500mg", "Amoxicillin 250mg", "Vitamin D3 1000IU"];
};
