import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerClinic } from "@/api/auth";
import {
  Button,
  Input,
  PasswordInput,
  Textarea,
  useToast,
} from "@/components/ui";
import { getErrorMessage, getStatus } from "@/lib/errors";
import {
  clinicRegisterSchema,
  type ClinicRegisterForm,
} from "@/lib/validation";
import { cn } from "@/lib/cn";

const STEP_ONE_FIELDS = [
  "clinicName",
  "city",
  "address",
  "contactInfo",
] as const;

/** Two short steps instead of one long form: easier on a phone. */
export function ClinicRegisterForm() {
  const navigate = useNavigate();
  const toast = useToast();
  const [step, setStep] = useState<1 | 2>(1);

  const {
    register,
    handleSubmit,
    setError,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<ClinicRegisterForm>({
    resolver: zodResolver(clinicRegisterSchema),
    defaultValues: {
      clinicName: "",
      city: "",
      address: "",
      contactInfo: "",
      adminName: "",
      email: "",
      password: "",
    },
  });

  // After a failed "Continue", re-check a field as soon as the person edits it,
  // so its error disappears the moment the value becomes valid.
  const field = (name: keyof ClinicRegisterForm) =>
    register(name, {
      onChange: () => {
        if (errors[name]) void trigger(name);
      },
    });

  const goNext = async () => {
    // Only check the fields on this step before moving on
    if (await trigger([...STEP_ONE_FIELDS])) setStep(2);
  };

  const submit = handleSubmit(async (values) => {
    try {
      await registerClinic(values);
      toast.success(
        "Clinic created. Check your email for the verification code.",
      );
      navigate(`/verify-otp?email=${encodeURIComponent(values.email)}&sent=1`);
    } catch (error) {
      if (getStatus(error) === 409) {
        setError("email", {
          message: "An account with this email already exists.",
        });
      } else {
        toast.error(getErrorMessage(error));
      }
    }
  });

  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(e) => {
        // Pressing Enter on step 1 should move to step 2, not submit half a form
        if (step === 1) {
          e.preventDefault();
          void goNext();
          return;
        }
        void submit(e);
      }}
    >
      {/* Step indicator */}
      <div aria-live="polite">
        <p className="mb-2 text-sm font-medium text-muted">
          Step {step} of 2:{" "}
          {step === 1 ? "Clinic details" : "Your admin account"}
        </p>
        <div className="grid grid-cols-2 gap-2" aria-hidden="true">
          <div className="h-1.5 rounded-full bg-brand-600" />
          <div
            className={cn(
              "h-1.5 rounded-full",
              step === 2 ? "bg-brand-600" : "bg-line",
            )}
          />
        </div>
      </div>

      {step === 1 && (
        <>
          <Input
            label="Clinic name"
            autoComplete="organization"
            error={errors.clinicName?.message}
            {...field("clinicName")}
          />
          <Input
            label="City"
            autoComplete="address-level2"
            hint="Patients will find your clinic by this city, so spell it the way they would search."
            error={errors.city?.message}
            {...field("city")}
          />
          <Textarea
            label="Full address"
            rows={2}
            autoComplete="street-address"
            error={errors.address?.message}
            {...field("address")}
          />
          <Input
            label="Clinic contact number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            error={errors.contactInfo?.message}
            {...field("contactInfo")}
          />
          <Button type="submit" fullWidth>
            Continue
          </Button>
        </>
      )}

      {step === 2 && (
        <>
          <Input
            label="Your name"
            autoComplete="name"
            error={errors.adminName?.message}
            {...field("adminName")}
          />
          <Input
            label="Email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            hint="You will use this to log in. We will send a verification code here."
            error={errors.email?.message}
            {...field("email")}
          />
          <PasswordInput
            label="Password"
            autoComplete="new-password"
            hint="At least 8 characters, with one uppercase letter and one number."
            error={errors.password?.message}
            {...field("password")}
          />
          <div className="flex flex-col-reverse gap-2 sm:flex-row">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setStep(1)}
              className="sm:w-auto"
            >
              Back
            </Button>
            <Button type="submit" fullWidth loading={isSubmitting}>
              Create clinic account
            </Button>
          </div>
        </>
      )}
    </form>
  );
}
