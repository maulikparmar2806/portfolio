"use client";

import { useCallback, useState, type ChangeEvent, type FormEvent } from "react";
import toast from "react-hot-toast";
import { openComposer, type ComposeChannel, type ContactDraft } from "@/lib/contact";

export const MESSAGE_MAX_LENGTH = 1000;

const EMPTY_DRAFT: ContactDraft = { name: "", subject: "", message: "" };

export type ComposerMode = "write" | "preview";

function isComposeChannel(value: string | undefined): value is ComposeChannel {
  return value === "mail-app" || value === "gmail";
}

export function useContactForm() {
  const [draft, setDraft] = useState<ContactDraft>(EMPTY_DRAFT);
  const [mode, setMode] = useState<ComposerMode>("write");

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setDraft((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
      const requested = submitter?.value;
      const channel: ComposeChannel = isComposeChannel(requested) ? requested : "mail-app";

      openComposer(draft, channel);
      toast.success(
        channel === "gmail"
          ? "Draft ready in Gmail — just hit Send."
          : "Draft ready in your mail app — just hit Send."
      );
    },
    [draft]
  );

  return { draft, mode, setMode, handleChange, handleSubmit };
}
