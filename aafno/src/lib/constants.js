export const CATEGORIES = [
  "Electronics",
  "Certificate",
  "Government Document",
  "Regular Document",
  "Clothing",
  "Bags & Wallets",
  "Keys",
  "Jewelry",
  "Pets",
  "Other",
];

export const DOCUMENT_CATEGORIES = new Set([
  "Certificate",
  "Government Document",
  "Regular Document",
]);

export const isDocumentCategory = (c) => DOCUMENT_CATEGORIES.has(c);

export function formatIssueDate(value) {
  if (!value) return "";
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return value;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return `${value.slice(8)}/${value.slice(5, 7)}/${value.slice(0, 4)}`;
  }
  return value;
}

export const DISTRICTS = [
  "Achham", "Arghakhanchi", "Baglung", "Baitadi", "Bajhang", "Bajura",
  "Banke", "Bara", "Bardiya", "Bhaktapur", "Bhojpur", "Chitwan", "Dadeldhura",
  "Dailekh", "Dang", "Darchula", "Dhading", "Dhankuta", "Dhanusha", "Dolakha",
  "Dolpa", "Doti", "Gorkha", "Gulmi", "Humla", "Ilam", "Jajarkot", "Jhapa",
  "Jumla", "Kailali", "Kalikot", "Kanchanpur", "Kapilvastu", "Kaski",
  "Kathmandu", "Kavrepalanchok", "Khotang", "Lalitpur", "Lamjung", "Mahottari",
  "Makwanpur", "Manang", "Morang", "Mugu", "Mustang", "Myagdi", "Nawalpur",
  "Nuwakot", "Okhaldhunga", "Palpa", "Panchthar", "Parbat", "Parsa",
  "Pyuthan", "Ramechhap", "Rasuwa", "Rautahat", "Rolpa", "Rukum East",
  "Rukum West", "Rupandehi", "Salyan", "Sankhuwasabha", "Saptari", "Sarlahi",
  "Sindhuli", "Sindhupalchok", "Siraha", "Solukhumbu", "Sunsari", "Surkhet",
  "Syangja", "Tanahun", "Taplejung", "Tehrathum", "Udayapur",
];

export const PARTNERS = [
  { name: "Himalayan Java", emoji: "☕", voucher: "10% off any drink" },
  { name: "City Stationery", emoji: "📓", voucher: "Free notebook" },
  { name: "Bhat-Bhateni", emoji: "🛒", voucher: "NPR 100 off above NPR 1000" },
  { name: "Daraz", emoji: "📦", voucher: "Free delivery coupon" },
];
