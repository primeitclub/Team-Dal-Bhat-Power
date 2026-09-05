// Auto-verification: does the submitted answer set match this item's expected
// answers? Normalizes for forgiveable differences (case, spacing, date format).
// Returns true when every submitted answer matches.

const norm = (s = "") => s.trim().toLowerCase().replace(/\s+/g, " ");
const normDate = (s = "") => {
  const n = s.replace(/[^0-9]/g, "");
  // Normalize to YYYYMMDD regardless of input order
  if (n.length === 8) {
    // If first 4 digits are a plausible year, it's already YYYYMMDD
    const first4 = parseInt(n.slice(0, 4), 10);
    if (first4 >= 1900 && first4 <= 2100) return n;
    // Otherwise assume DDMMYYYY (most common in Nepal/India)
    // DD MM YYYY → YYYY MMDD
    return n.slice(4, 8) + n.slice(2, 4) + n.slice(0, 2);
  }
  return n;
};

export function verifyAnswers(item, answers) {
  const isDoc = item.documentName != null || item.issuedDate != null;
  if (isDoc) {
    return (
      norm(answers.documentName) === norm(item.documentName) &&
      normDate(answers.issuedDate) === normDate(item.issuedDate)
    );
  }
  // Non-documents carry one posted question + private answer.
  return norm(answers.answer) === norm(item.verificationAnswer);
}
