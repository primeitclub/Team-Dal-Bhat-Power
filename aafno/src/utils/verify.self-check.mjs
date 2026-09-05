// Runnable self-check for verify.js — `node src/utils/verify.self-check.mjs`
import assert from "node:assert/strict";
import { verifyAnswers } from "./verify.js";

const docItem = {
  documentId: "AB-123 45",
  issuedDate: "12/04/2019",
  verificationAnswer: "AB-123 45",
};
assert.equal(
  verifyAnswers(docItem, { answer: "ab12345" }),
  true,
  "document ID",
);
assert.equal(
  verifyAnswers(docItem, { answer: "wrong" }),
  false,
  "wrong document ID",
);

const phoneItem = { verificationAnswer: "green steel bottle inside" };
assert.equal(
  verifyAnswers(phoneItem, { answer: "Green steel bottle INSIDE" }),
  true,
  "non-doc correct",
);
assert.equal(
  verifyAnswers(phoneItem, { answer: "a red wallet" }),
  false,
  "non-doc wrong",
);

console.log("verify ✓ all assertions passed");