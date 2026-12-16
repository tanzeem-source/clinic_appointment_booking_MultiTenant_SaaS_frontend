import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPassword, resetPassword } from "@/api/auth";
import { AuthShell } from "@/components/auth/AuthShell";
import { OtpInput } from "@/components/auth/OtpInput";
import { Button, Input, PasswordInput, useToast } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { useCountdown } from "@/hooks/useCountdown";
import { OTP_RESEND_COOLDOWN_SECONDS } from "@/lib/config";
import { getErrorMessage } from "@/lib/errors";
import {
  emailSchema,
  resetPasswordSchema,
  type ResetPasswordForm,
} from "@/lib/validation";

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { clear } = useAuth();

  const emailFromUrl = params.get("email") ?? "";
  // ?sent=1 means a code was just requested, so the resend button starts on cooldown
  const justSent = params.get("sent") === "1";
  const { seconds, start } = useCountdown(
    justSent ? OTP_RESEND_COOLDOWN_SECONDS : 0,
  );

  const [formError, setFormError] = useState<string | null>(null);
  const [resending, setResending] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: emailFromUrl, otp: "", newPassword: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      const message = await resetPassword(values);
      // A reset ends every session, including one open in this browser, and does not log anyone in
      clear();
      toast.success(message);
      navigate("/login", { replace: true });
    } catch (error) {
      // The server uses one message for a wrong code, an expired code and a locked reset
      setFormError(getErrorMessage(error));
      setValue("otp", "");
    }
  });

  const handleResend = async () => {
    const email = getValues("email");
    if (!emailSchema.safeParse(email).success) {
      setFormError("Enter a valid email address first.");
      return;
    }
    setResending(true);
    try {
      const message = await forgotPassword(email);
      toast.info(message);
      setValue("otp", "");
      setFormError(null);
      start(OTP_RESEND_COOLDOWN_SECONDS);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle={
        emailFromUrl
          ? `Enter the 6-digit code we sent to ${emailFromUrl}, then choose a new password.`
          : "Enter the 6-digit code from your email, then choose a new password."
      }
      footer={
        <>
          Back to{" "}
          <Link
            to="/login"
            className="font-semibold text-brand-700 hover:underline"
          >
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {/* Only ask for the email when we do not already know it */}
        {!emailFromUrl && (
          <Input
            label="Email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            error={errors.email?.message}
            {...register("email")}
          />
        )}

        <div className="space-y-2">
          <p className="text-center text-sm font-medium text-ink">Reset code</p>
          <Controller
            control={control}
            name="otp"
            render={({ field }) => (
              <OtpInput
                value={field.value}
                onChange={(value) => {
                  field.onChange(value);
                  setFormError(null);
                }}
                disabled={isSubmitting}
                hasError={!!errors.otp || !!formError}
              />
            )}
          />
          {errors.otp && (
            <p role="alert" className="text-center text-sm text-danger">
              {errors.otp.message}
            </p>
          )}
        </div>

        <PasswordInput
          label="New password"
          autoComplete="new-password"
          hint="At least 8 characters, with one uppercase letter and one number."
          error={errors.newPassword?.message}
          {...register("newPassword")}
        />

        {formError && (
          <p
            role="alert"
            className="rounded-control border border-danger/20 bg-danger-bg px-3 py-2 text-center text-sm text-danger"
          >
            {formError}
          </p>
        )}

        <Button type="submit" fullWidth loading={isSubmitting}>
          Reset password
        </Button>

        <div className="text-center text-sm text-muted">
          Did not get a code?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={seconds > 0 || resending}
            className="font-semibold text-brand-700 hover:underline disabled:cursor-not-allowed disabled:text-muted disabled:no-underline"
          >
            {seconds > 0
              ? `Send a new code in ${seconds}s`
              : resending
                ? "Sending..."
                : "Send a new code"}
          </button>
        </div>
      </form>
    </AuthShell>
  );
}
