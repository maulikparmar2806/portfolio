import { CONTACT } from "@/lib/portfolio";

export interface ContactDraft {
  name: string;
  subject: string;
  message: string;
}

export type ComposeChannel = "mail-app" | "gmail";

export function formatEmailBody({ name, message }: ContactDraft): string {
  const cleanMessage = message.trim() || "(Your project details will appear here)";
  const cleanName = name.trim() || "Your Name";
  return `Hi Maulik,\n\n${cleanMessage}\n\nBest regards,\n${cleanName}`;
}

export function buildMailtoHref(draft: ContactDraft): string {
  const params = `subject=${encodeURIComponent(draft.subject.trim())}&body=${encodeURIComponent(formatEmailBody(draft))}`;
  return `mailto:${CONTACT.email}?${params}`;
}

export function buildGmailHref(draft: ContactDraft): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT.email,
    su: draft.subject.trim(),
    body: formatEmailBody(draft),
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function openComposer(draft: ContactDraft, channel: ComposeChannel): void {
  if (channel === "gmail") {
    window.open(buildGmailHref(draft), "_blank", "noopener,noreferrer");
    return;
  }
  window.location.href = buildMailtoHref(draft);
}
