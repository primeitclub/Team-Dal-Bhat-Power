export const CATEGORIES = [
  "Electronics",
  "Documents",
  "Academic Certificates",
  "Government Documents",
  "Other Official Documents",
  "Clothing",
  "Bags & Wallets",
  "Keys",
  "Jewelry",
  "Pets",
  "Other",
];

export const DOCUMENT_CATEGORIES = new Set([
  "Documents",
  "Academic Certificates",
  "Government Documents",
  "Other Official Documents",
]);

export const isDocumentCategory = (c) => DOCUMENT_CATEGORIES.has(c);

export const WARDS = [
  "Kathmandu Metro 1-32",
  "Lalitpur Metro 1-29",
  "Bharatpur Metro 1-36",
  "Pokharapur Metro 1-33",
  "Other",
];

export const PARTNERS = [
  { name: "Himalayan Java", emoji: "☕", voucher: "10% off any drink" },
  { name: "City Stationery", emoji: "📓", voucher: "Free notebook" },
  { name: "Bhat-Bhateni", emoji: "🛒", voucher: "NPR 100 off above NPR 1000" },
  { name: "Daraz", emoji: "📦", voucher: "Free delivery coupon" },
];
