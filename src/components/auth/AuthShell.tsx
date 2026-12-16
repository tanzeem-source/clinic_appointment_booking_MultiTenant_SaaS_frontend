import type { ReactNode } from "react";
import { CalendarCheck, ShieldCheck, Star } from "lucide-react";

const points = [
  { icon: CalendarCheck, text: "Book a clinic appointment in a few taps" },
  { icon: ShieldCheck, text: "Secure online payment, instant confirmation" },
  { icon: Star, text: "Read honest reviews from real patients" },
];

/**
 * Page frame for login, register and verify. One column on phones and tablets;
 * on desktop a brand panel appears beside the form.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-panel border border-line bg-white lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-brand-900 p-10 text-white lg:flex">
        <div>
          <p className="text-2xl font-semibold leading-snug">
            Healthcare appointments, without the waiting room.
          </p>
        </div>
        <ul className="space-y-4">
          {points.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-brand-100">
              <Icon size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </aside>

      <div className="min-w-0 p-5 sm:p-8">
        <div className="mb-6 space-y-1">
          <h1 className="text-2xl sm:text-3xl">{title}</h1>
          {subtitle && <p className="text-muted">{subtitle}</p>}
        </div>
        {children}
        {footer && (
          <div className="mt-6 border-t border-line pt-4 text-center text-muted">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
