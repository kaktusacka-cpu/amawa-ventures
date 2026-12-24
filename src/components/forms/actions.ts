"use server";

import { sendEmail, type SendResult } from "@/lib/send-email";

export type FormState = {
  status: "idle" | "invalid-email" | "missing" | SendResult;
  /** What the visitor wrote, to keep it on the page if something fails */
  values?: Record<string, string>;
};

const EMAIL = /^[^\s@<>"(),;:]+@[^\s@<>"(),;:]+\.[^\s@<>"(),;:]{2,}$/;

function read(form: FormData, name: string, max: number): string {
  const value = form.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

/** Hidden field that people do not see. When it is filled in, it was a robot. */
const isRobot = (form: FormData) => read(form, "website", 200) !== "";

export async function sendContact(_previous: FormState, form: FormData): Promise<FormState> {
  if (isRobot(form)) return { status: "sent" };

  const values = {
    reason: oneLine(read(form, "reason", 120)),
    name: oneLine(read(form, "name", 120)),
    organization: oneLine(read(form, "organization", 160)),
    email: oneLine(read(form, "email", 254)),
    line: oneLine(read(form, "line", 80)),
    message: read(form, "message", 5000),
  };
  if (!values.name) return { status: "missing", values };
  if (!EMAIL.test(values.email)) return { status: "invalid-email", values };

  const status = await sendEmail({
    subject: `Website: ${values.name}${values.organization ? ` (${values.organization})` : ""}`,
    replyTo: values.email,
    text: [
      `Reason: ${values.reason}`,
      `Name: ${values.name}`,
      `Organization: ${values.organization || "-"}`,
      `Email: ${values.email}`,
      `Line of interest: ${values.line}`,
      "",
      values.message || "(no message)",
    ].join("\n"),
  });
  return status === "sent" ? { status } : { status, values };
}

export async function subscribe(_previous: FormState, form: FormData): Promise<FormState> {
  if (isRobot(form)) return { status: "sent" };

  const email = oneLine(read(form, "email", 254));
  if (!EMAIL.test(email)) return { status: "invalid-email", values: { email } };

  const status = await sendEmail({
    subject: "Website: newsletter request",
    replyTo: email,
    text: `${email} wants to receive the newsletter.\n\nAsk them to confirm by email before adding them to the list.`,
  });
  return status === "sent" ? { status } : { status, values: { email } };
}
