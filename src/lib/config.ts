export const SITE_URL = "https://www.aspparivaar.in";

export const RAZORPAY_KEY_ID =
  process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_live_S2VewO1jmc2WbS";

export const PRODUCTION_API_URL = "https://asp-backend-live.onrender.com";

export function getApiBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, "");
  }

  if (typeof window !== "undefined") {
    const hostname = window.location.hostname;
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "[::1]"
    ) {
      return "http://localhost:5000";
    }
  }

  return PRODUCTION_API_URL;
}

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/ajeevan-samarpan-parivaar-84424b354",
  instagram: "https://www.instagram.com/asp_parivar",
  youtube: "https://www.youtube.com/@aspparivaar",
  whatsapp: "https://wa.me/+919935920617",
} as const;

export const CONTACT_INFO = {
  phone: "+91 99359 20617",
  phoneHref: "tel:+919935920617",
  email: "aspparivaar@gmail.com",
  emailHref: "mailto:aspparivaar@gmail.com",
  address:
    "616/009P IIM Road, Dwarikapuri Colony, Allu Nagar Diguria, Lucknow - 226020",
} as const;
