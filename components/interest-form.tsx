"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Bike, Car, Check, CircleCheck, MessagesSquare, Motorbike, Store, type LucideIcon } from "lucide-react";
import { registerInterest, type InterestState } from "@/app/actions";
import { HONEYPOT_FIELD, formRoles, roleIds, type RoleId } from "@/config/form";
import { marketConfig, serviceAreas } from "@/config/market";
import { buttonClass } from "@/components/ui";

const initialState: InterestState = { status: "idle" };

const roleIcons: Record<RoleId, LucideIcon> = { restaurant: Store, rider: Bike, customer: MessagesSquare };
const vehicleIcons: Record<string, LucideIcon> = { Motorbike, Bicycle: Bike, Car };

const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-2.5 text-base text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/25 aria-invalid:border-red-600";
const labelClass = "mb-1.5 block text-sm font-semibold text-ink";

function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  if (!messages?.length) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-700">
      {messages[0]}
    </p>
  );
}

function isRole(value: unknown): value is RoleId {
  return roleIds.includes(value as RoleId);
}

/* ------------------------------------------------------------------ */

function RolePicker({ value, onChange, error }: { value: RoleId; onChange: (r: RoleId) => void; error?: string[] }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-primary">I want to</legend>
      <div className="grid gap-2">
        {roleIds.map((id) => {
          const Icon = roleIcons[id];
          return (
            <label
              key={id}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-transparent bg-white/60 px-3 py-2.5 text-sm font-semibold text-ink transition-all hover:bg-white has-checked:border-primary has-checked:bg-white has-checked:shadow-soft has-focus-visible:ring-2 has-focus-visible:ring-primary/40"
            >
              <input type="radio" name="role" value={id} checked={value === id} onChange={() => onChange(id)} className="peer sr-only" />
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-lavender text-primary transition-colors peer-checked:bg-primary peer-checked:text-white">
                <Icon className="size-4" aria-hidden />
              </span>
              <span className="flex-1">{formRoles[id].label}</span>
              <span
                aria-hidden
                className="flex size-5 shrink-0 scale-75 items-center justify-center rounded-full bg-primary text-white opacity-0 transition-all peer-checked:scale-100 peer-checked:opacity-100"
              >
                <Check className="size-3" strokeWidth={3} />
              </span>
            </label>
          );
        })}
      </div>
      <FieldError id="role-error" messages={error} />
    </fieldset>
  );
}

/** Short checklist in the sidebar: "What happens next" for the picked option, or partner requirements. */
function SidebarList({ title, items, numbered, live }: { title: string; items: readonly string[]; numbered?: boolean; live?: boolean }) {
  return (
    <div aria-live={live ? "polite" : undefined}>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{title}</p>
      <ol className="mt-3 space-y-2.5">
        {items.map((item, i) => (
          <li key={item} className="flex gap-2.5 text-sm text-ink">
            <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">
              {numbered ? i + 1 : <Check className="size-3" strokeWidth={3} aria-hidden />}
            </span>
            {item}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/**
 * Sign-up / enquiry form. Choosing an option shows information about it and
 * the fields that option needs. Pass `role` to fix the option (partner pages)
 * and hide the picker. Submits through a server action.
 */
type FormProps = {
  /** Fixes the option and hides the picker (partner pages). */
  role?: RoleId;
  /** Option selected when the form first renders. */
  initialRole?: RoleId;
  title?: string;
  submitLabel?: string;
  /** Sidebar checklist shown instead of the picker when `role` is fixed (e.g. partner requirements). */
  checklist?: { title: string; items: readonly string[] };
};

/**
 * Pre-selects an option from the URL, e.g. `/?type=customer#join`.
 * Must be rendered inside <Suspense> because it reads search params.
 */
export function InterestFormFromUrl(props: Omit<FormProps, "role" | "initialRole">) {
  const type = useSearchParams().get("type");
  const initialRole = isRole(type) ? type : undefined;
  // Re-mount when the requested option changes so the selection follows the link.
  return <InterestForm key={initialRole ?? "default"} initialRole={initialRole} {...props} />;
}

export function InterestForm({ role: presetRole, initialRole, title, submitLabel, checklist }: FormProps) {
  const [state, formAction, pending] = useActionState(registerInterest, initialState);
  const v = state.values ?? {};
  // Start on the submitted option when the page is re-rendered after an error (no-JavaScript submit).
  const [picked, setPicked] = useState<RoleId>(isRole(v.role) ? v.role : presetRole ?? initialRole ?? "restaurant");
  const active = presetRole ?? picked;

  if (state.status === "success") {
    const r = isRole(state.role) ? formRoles[state.role] : formRoles.customer;
    return (
      <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-card bg-white p-8 text-center shadow-lift sm:p-12" role="status">
        <span className="flex size-16 items-center justify-center rounded-full bg-lavender">
          <CircleCheck className="size-9 text-primary" aria-hidden />
        </span>
        <p className="max-w-sm text-lg font-semibold text-ink">{r.success}</p>
      </div>
    );
  }

  const e = state.errors ?? {};
  const describedBy = (field: keyof typeof e) => (e[field] ? `${field}-error` : undefined);
  const r = formRoles[active];

  return (
    <form
      // Re-key on each error so refilled defaultValues apply.
      key={state.status === "error" ? JSON.stringify(v) : "fresh"}
      action={formAction}
      className="grid gap-3 rounded-card bg-white p-3 text-ink shadow-lift lg:grid-cols-[19rem_1fr]"
      noValidate
    >
      {/* Sidebar */}
      <aside className="grid content-start gap-6 rounded-[1.1rem] bg-lavender p-5">
        {presetRole ? (
          <>
            <input type="hidden" name="role" value={presetRole} />
            {checklist && <SidebarList title={checklist.title} items={checklist.items} />}
          </>
        ) : (
          <>
            <RolePicker value={picked} onChange={setPicked} error={e.role} />
            <SidebarList title="What happens next" items={r.next} numbered live />
          </>
        )}
      </aside>

      {/* Fields */}
      <div className="flex flex-col gap-5 p-3 sm:p-5">
      {/* Honeypot: hidden from people and screen readers; bots that fill it are rejected. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      {title && <h3 className="text-xl font-extrabold">{title}</h3>}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Full name</label>
          <input id="name" name="name" autoComplete="name" required defaultValue={v.name} aria-invalid={!!e.name} aria-describedby={describedBy("name")} className={inputClass} />
          <FieldError id="name-error" messages={e.name} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={marketConfig.phone.placeholder}
            required
            defaultValue={v.phone}
            aria-invalid={!!e.phone}
            aria-describedby={describedBy("phone")}
            className={inputClass}
          />
          <FieldError id="phone-error" messages={e.phone} />
        </div>
        <div className={active === "customer" ? "sm:col-span-2" : undefined}>
          <label htmlFor="area" className={labelClass}>Region</label>
          <select id="area" name="area" required defaultValue={v.area ?? ""} aria-invalid={!!e.area} aria-describedby={describedBy("area")} className={inputClass}>
            <option value="" disabled>Select your region</option>
            {serviceAreas.map((a) => (
              <option key={a.name} value={a.name}>{a.name}</option>
            ))}
          </select>
          <FieldError id="area-error" messages={e.area} />
        </div>

        {/* Fields for the selected option */}
        {active === "restaurant" && (
          <>
            <div>
              <label htmlFor="business" className={labelClass}>Restaurant name</label>
              <input id="business" name="business" autoComplete="organization" required defaultValue={v.business} aria-invalid={!!e.business} aria-describedby={describedBy("business")} className={inputClass} />
              <FieldError id="business-error" messages={e.business} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="cuisine" className={labelClass}>
                Type of food <span className="font-normal text-muted">(optional)</span>
              </label>
              <select id="cuisine" name="cuisine" defaultValue={v.cuisine ?? ""} className={inputClass}>
                <option value="">Select a type</option>
                {formRoles.restaurant.cuisines.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </>
        )}

        {active === "rider" && (
          <fieldset>
            <legend className={labelClass}>Your vehicle</legend>
            <div className="grid grid-cols-3 gap-2">
              {formRoles.rider.vehicles.map((vehicle) => {
                const Icon = vehicleIcons[vehicle] ?? Bike;
                return (
                  <label
                    key={vehicle}
                    className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-line px-2 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary/40 has-checked:border-primary has-checked:bg-lavender has-checked:text-primary has-focus-visible:ring-2 has-focus-visible:ring-primary/40"
                  >
                    <input type="radio" name="vehicle" value={vehicle} defaultChecked={v.vehicle === vehicle} className="sr-only" />
                    <Icon className="size-4 shrink-0" aria-hidden />
                    {vehicle}
                  </label>
                );
              })}
            </div>
            <FieldError id="vehicle-error" messages={e.vehicle} />
          </fieldset>
        )}

        {active === "customer" && (
          <div className="sm:col-span-2">
            <label htmlFor="message" className={labelClass}>Your message</label>
            <textarea
              id="message"
              name="message"
              rows={3}
              required
              placeholder="Tell us about your question or order"
              defaultValue={v.message}
              aria-invalid={!!e.message}
              aria-describedby={describedBy("message")}
              className={`${inputClass} resize-y`}
            />
            <FieldError id="message-error" messages={e.message} />
          </div>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        {state.status === "error" ? (
          <p className="text-sm text-red-700" aria-live="polite">{state.message}</p>
        ) : (
          <p className="text-sm text-muted">The Dropa team will call you back.</p>
        )}
        <button type="submit" disabled={pending} className={`${buttonClass("primary")} w-full shrink-0 disabled:opacity-60 sm:w-auto`}>
          {pending ? "Sending…" : submitLabel ?? r.submit}
        </button>
      </div>
      </div>
    </form>
  );
}
