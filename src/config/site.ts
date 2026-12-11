import { localEditorialEnabled } from "@/config/release";
export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface SupportedLocale {
  code: string;
  label: string;
  nativeLabel: string;
  script: string;
  dir: "ltr" | "rtl";
  status: "active" | "prepared";
}

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "ITIHASA",
  tagline:
    process.env.NEXT_PUBLIC_SITE_TAGLINE?.trim() ||
    "The Digital Encyclopedia of Indian Civilization",
  description:
    "An interconnected, evidence-based digital encyclopedia, historical atlas, museum archive, and research infrastructure documenting the history and cultural heritage of the Indian subcontinent.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://it1hasa.vercel.app",
  enableAiAssistant:
    process.env.NEXT_PUBLIC_ENABLE_AI_ASSISTANT === "true",
  primaryNav: [
    { label: "Explore", href: "/explore" },
    { label: "Atlas", href: "/atlas" },
    { label: "Timeline", href: "/timeline" },
    { label: "Encyclopedia", href: "/encyclopedia" },
    { label: "Museum", href: "/museum" },
    { label: "Archive", href: "/archive" },
    { label: "Stories", href: "/stories" },
  ] satisfies NavLinkItem[],
  secondaryNav: [
    { label: "Civilizations", href: "/civilizations" },
    { label: "Dynasties", href: "/dynasties" },
    { label: "People", href: "/people" },
    { label: "Places", href: "/places" },
    { label: "Cities", href: "/cities" },
    { label: "Events", href: "/events" },
    { label: "Culture", href: "/culture" },
    { label: "India & the World", href: "/world" },
    { label: "Research", href: "/research" },
    { label: "Debates", href: "/debates" },
    { label: "Education", href: "/education" },
    { label: "Collections", href: "/collections" },
    ...(localEditorialEnabled
      ? [
          { label: "Discussions", href: "/discussions" },
          { label: "Contribute", href: "/contribute" },
        ]
      : []),
    { label: "About", href: "/about" },
  ] satisfies NavLinkItem[],
  supportedLocales: [
    { code: "en", label: "English", nativeLabel: "English", script: "Latin", dir: "ltr", status: "active" },
    { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", script: "Devanagari", dir: "ltr", status: "prepared" },
    { code: "sa", label: "Sanskrit", nativeLabel: "संस्कृतम्", script: "Devanagari", dir: "ltr", status: "prepared" },
    { code: "ta", label: "Tamil", nativeLabel: "தமிழ்", script: "Tamil", dir: "ltr", status: "prepared" },
    { code: "te", label: "Telugu", nativeLabel: "తెలుగు", script: "Telugu", dir: "ltr", status: "prepared" },
    { code: "bn", label: "Bengali", nativeLabel: "বাংলা", script: "Bengali", dir: "ltr", status: "prepared" },
    { code: "mr", label: "Marathi", nativeLabel: "मराठी", script: "Devanagari", dir: "ltr", status: "prepared" },
    { code: "gu", label: "Gujarati", nativeLabel: "ગુજરાતી", script: "Gujarati", dir: "ltr", status: "prepared" },
    { code: "kn", label: "Kannada", nativeLabel: "ಕನ್ನಡ", script: "Kannada", dir: "ltr", status: "prepared" },
    { code: "ml", label: "Malayalam", nativeLabel: "മലയാളം", script: "Malayalam", dir: "ltr", status: "prepared" },
    { code: "or", label: "Odia", nativeLabel: "ଓଡ଼ିଆ", script: "Odia", dir: "ltr", status: "prepared" },
    { code: "pa", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ", script: "Gurmukhi", dir: "ltr", status: "prepared" },
    { code: "as", label: "Assamese", nativeLabel: "অসমীয়া", script: "Bengali-Assamese", dir: "ltr", status: "prepared" },
    { code: "ur", label: "Urdu", nativeLabel: "اردو", script: "Nastaliq / Perso-Arabic", dir: "rtl", status: "prepared" },
    { code: "pi", label: "Pali", nativeLabel: "पालि", script: "Brahmi / Devanagari / IAST", dir: "ltr", status: "prepared" },
    { code: "pra", label: "Prakrit", nativeLabel: "प्राकृत", script: "Brahmi / Devanagari / IAST", dir: "ltr", status: "prepared" },
  ] satisfies SupportedLocale[],
};
