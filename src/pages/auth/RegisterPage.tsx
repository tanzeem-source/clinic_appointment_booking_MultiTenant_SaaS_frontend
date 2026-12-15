import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { AuthShell } from "@/components/auth/AuthShell";
import { ClinicRegisterForm } from "@/components/auth/ClinicRegisterForm";
import { PatientRegisterForm } from "@/components/auth/PatientRegisterForm";
import { PageSkeleton } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { getHomePath } from "@/lib/routes";
import { cn } from "@/lib/cn";
import type { AccountType } from "@/types";

const options: Array<{ value: AccountType; label: string }> = [
  { value: "patient", label: "I am a patient" },
  { value: "clinic", label: "I own a clinic" },
];

export function RegisterPage() {
  const [params] = useSearchParams();
  const { user, loading } = useAuth();
  const [accountType, setAccountType] = useState<AccountType>(
    params.get("role") === "clinic" ? "clinic" : "patient",
  );

  if (loading) return <PageSkeleton />;
  if (user) return <Navigate to={getHomePath(user)} replace />;

  return (
    <AuthShell
      title="Create your account"
      subtitle={
        accountType === "clinic"
          ? "Register your clinic to start taking online bookings."
          : "Book clinic appointments in minutes."
      }
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-brand-700 hover:underline"
          >
            Log in
          </Link>
        </>
      }
    >
      <fieldset className="mb-5">
        <legend className="mb-1.5 text-sm font-medium text-ink">
          Register as
        </legend>
        <div
          role="radiogroup"
          className="grid grid-cols-2 gap-2 rounded-control bg-surface p-1"
        >
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={accountType === o.value}
              onClick={() => setAccountType(o.value)}
              className={cn(
                "tap rounded-control px-2 text-sm font-semibold transition-colors sm:text-base",
                accountType === o.value
                  ? "bg-white text-brand-700 shadow-sm"
                  : "text-muted hover:text-ink",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>

      {accountType === "clinic" ? (
        <ClinicRegisterForm />
      ) : (
        <PatientRegisterForm />
      )}
    </AuthShell>
  );
}
