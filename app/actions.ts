"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { serviceAreas } from "@/config/market";
import { HONEYPOT_FIELD, formRoles, roleIds } from "@/config/form";
import { formatPhone, isValidLocalPhone } from "@/lib/format";
import { rateLimit } from "@/lib/rate-limit";

/** Max submissions per visitor (IP) per window. */
const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };

const vehicles: readonly string[] = formRoles.rider.vehicles;

const interestSchema = z
  .object({
    role: z.enum(roleIds, { error: "Choose how you want to work with Dropa." }),
    name: z.string().trim().min(2, "Enter your name.").max(100),
    phone: z
      .string()
      .trim()
      .refine(isValidLocalPhone, "Enter a valid 7-digit phone number.")
      .transform(formatPhone),
    area: z.enum(serviceAreas.map((a) => a.name) as [string, ...string[]], {
      error: "Choose your region.",
    }),
    business: z.string().trim().max(120).optional(),
    cuisine: z.string().trim().max(60).optional(),
    vehicle: z.string().trim().max(40).optional(),
    message: z.string().trim().max(1000).optional(),
  })
  .superRefine((d, ctx) => {
    if (d.role === "restaurant" && (!d.business || d.business.length < 2)) {
      ctx.addIssue({ code: "custom", path: ["business"], message: "Enter your restaurant's name." });
    }
    if (d.role === "rider" && !vehicles.includes(d.vehicle ?? "")) {
      ctx.addIssue({ code: "custom", path: ["vehicle"], message: "Choose your vehicle." });
    }
    if (d.role === "customer" && (!d.message || d.message.length < 5)) {
      ctx.addIssue({ code: "custom", path: ["message"], message: "Tell us how we can help." });
    }
  });

type Field = "role" | "name" | "phone" | "area" | "business" | "cuisine" | "vehicle" | "message";

export type InterestState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** The role the submission was for — used to tailor the success message. */
  role?: string;
  errors?: Partial<Record<Field, string[]>>;
  /** Submitted values, returned on error so the form can be refilled (React resets forms after an action). */
  values?: Partial<Record<Field, string>>;
};

const fields: Field[] = ["role", "name", "phone", "area", "business", "cuisine", "vehicle", "message"];

async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

export async function registerInterest(_prev: InterestState, formData: FormData): Promise<InterestState> {
  // Spam protection 1: a filled honeypot means a bot. Pretend it worked so the bot learns nothing.
  if (String(formData.get(HONEYPOT_FIELD) ?? "").trim() !== "") {
    return { status: "success", role: String(formData.get("role") ?? "") };
  }

  // Spam protection 2: limit submissions per visitor.
  if (!rateLimit(`interest:${await clientIp()}`, RATE_LIMIT)) {
    return {
      status: "error",
      message: "Too many submissions from your connection. Please wait a few minutes and try again.",
      values: Object.fromEntries(fields.map((f) => [f, String(formData.get(f) ?? "")])),
    };
  }

  const values = Object.fromEntries(fields.map((f) => [f, String(formData.get(f) ?? "")])) as Record<Field, string>;

  // Only keep the fields relevant to the chosen role; blank optional fields become undefined.
  const parsed = interestSchema.safeParse({
    ...values,
    business: values.role === "restaurant" ? values.business || undefined : undefined,
    cuisine: values.role === "restaurant" ? values.cuisine || undefined : undefined,
    vehicle: values.role === "rider" ? values.vehicle || undefined : undefined,
    message: values.role === "customer" ? values.message || undefined : undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors as InterestState["errors"],
      values,
    };
  }

  // TODO: deliver the sign-up (email, sheet, or database) — submissions are not stored yet.
  // Log only non-personal fields; never log names or phone numbers.
  console.info("[dropa] new sign-up", { role: parsed.data.role, area: parsed.data.area });

  return { status: "success", role: parsed.data.role };
}
