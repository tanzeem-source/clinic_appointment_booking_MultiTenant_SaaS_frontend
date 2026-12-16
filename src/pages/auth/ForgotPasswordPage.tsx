import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPassword } from "@/api/auth";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button, Input, useToast } from "@/components/ui";
import { getErrorMessage } from "@/lib/errors";
import {
  forgotPasswordSchema,
  type ForgotPasswordForm,
} from "@/lib/validation";

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      // The server gives the same answer whether or not this email has an account
      const message = await forgotPassword(values.email);
      toast.info(message);
      navigate(
        `/reset-password?email=${encodeURIComponent(values.email)}&sent=1`,
      );
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  });

  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter your email and we will send you a 6-digit code to reset it."
      footer={
        <>
          Remembered it?{" "}
          <Link
            to="/login"
            className="font-semibold text-brand-700 hover:underline"
          >
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Input
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          error={errors.email?.message}
          {...register("email")}
        />

        {formError && (
          <p
            role="alert"
            className="rounded-control border border-danger/20 bg-danger-bg px-3 py-2 text-sm text-danger"
          >
            {formError}
          </p>
        )}

        <Button type="submit" fullWidth loading={isSubmitting}>
          Send reset code
        </Button>
      </form>
    </AuthShell>
  );
}
