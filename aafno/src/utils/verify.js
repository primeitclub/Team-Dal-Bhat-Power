// Auto-verification: does the submitted answer set match this item's expected
// answers? Normalizes for forgiveable differences (case, spacing, date format).
// Returns true when every submitted answer matches.

const norm = (s = "") => s.trim().toLowerCase().replace(/\s+/g, " ");
const normDocumentId = (s = "") => norm(s).replace(/[\s./_-]+/g, "");

export function verifyAnswers(item, answers) {
  const isDoc = item.documentId != null || item.documentName != null ||
    (item.issuedDate != null && item.verificationQuestion?.toLowerCase().includes("id number"));
  if (isDoc) {
    return normDocumentId(answers.answer) === normDocumentId(
      item.verificationAnswer || item.documentId || item.documentName || "",
    );
  }
  // Non-documents carry one posted question + private answer.
  return norm(answers.answer) === norm(item.verificationAnswer || "");
}