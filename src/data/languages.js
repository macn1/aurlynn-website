// Source: Website Content and Build Spec v1, section 2 (Global rules).
// `code` is the BCP 47 tag used for the lang attribute and for /book-demo?lang=.
export const languages = [
  { code: "en", name: "English", native: "English" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "bn", name: "Bengali", native: "বাংলা" },
  { code: "ta", name: "Tamil", native: "தமிழ்" },
  { code: "te", name: "Telugu", native: "తెలుగు" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", native: "മലയാളം" },
  { code: "mr", name: "Marathi", native: "मराठी" },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "or", name: "Odia", native: "ଓଡ଼ିଆ" },
];

export const languageByCode = Object.fromEntries(languages.map((l) => [l.code, l]));

// Small print required near every sample call (spec section 2).
export const sampleSmallPrint = "Scripted scenarios performed by the Aurlynn voice agent. Not customer recordings.";
export const sampleCaption = (language) => `Sample call · ${language} · scripted scenario with the Aurlynn agent`;
