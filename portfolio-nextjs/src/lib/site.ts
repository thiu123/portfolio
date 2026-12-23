import { toast } from "sonner";

export const OWNER_NAME = "Bui Trung Hieu";
export const EMAIL = "buitrunghieu.dev@gmail.com";
export const PHONE = "+84 971 450 800";
export const PHONE_HREF = "tel:+84971450800";
export const GITHUB_URL = "https://github.com/thiu123";
export const GITHUB_HANDLE = "github.com/thiu123";
export const LINKEDIN_URL = "https://www.linkedin.com/in/bui-hieu-b84b2b277/";
export const LINKEDIN_HANDLE = "linkedin.com/in/bui-hieu-b84b2b277";
export const CV_URL = "/Bui-Trung-Hieu-Frontend-Developer-CV.pdf";
export const SITE_URL = "https://buitrunghieu-portfolio.vercel.app";

/** Copies the email address and reports the outcome through a toast. */
export async function copyEmail(messages: {
  success: string;
  failure: string;
}): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(EMAIL);
    toast.success(messages.success);
    return true;
  } catch {
    toast.error(messages.failure, { description: EMAIL });
    return false;
  }
}

