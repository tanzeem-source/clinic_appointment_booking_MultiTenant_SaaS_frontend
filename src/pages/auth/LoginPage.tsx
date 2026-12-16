import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { AuthShell } from "@/components/auth/AuthShell";
import {
  Button,
  Input,
  PageSkeleton,
  PasswordInput,
  useToast,
} from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { getErrorMessage, getStatus } from "@/lib/errors";
import { getHomePath, safeReturnTo } from "@/lib/routes";
import { loginSchema, type LoginForm } from "@/lib/validation";

/** The server answers 403 "Please verify your email before logging in." for unverified accounts. */
function isUnverified(error: unknown): boolean {
  if (!axios.isAxiosError(error) || getStatus(error) !== 403) return false;
  const data = error.response?.data as { error?: string } | undefined;
  return /verify your email/i.test(data?.error ?? "");
}

export function LoginPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { user, loading, login } = useAuth();
  const returnTo = safeReturnTo(params.get("returnTo"));
  // Problems that are not about one field: locked account, deactivated account, server down
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  if (loading) return <PageSkeleton />;
  if (user) return <Navigate to={returnTo ?? getHomePath(user)} replace />;

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      const loggedIn = await login(values.email, values.password);
      if (!loggedIn) {
        setFormError(
          "You are logged in, but we could not load your account. Please refresh the page.",
        );
        return;
      }
      navigate(returnTo ?? getHomePath(loggedIn), { replace: true });
    } catch (error) {
      if (isUnverified(error)) {
        toast.info("Please verify your email first.");
        navigate(`/verify-otp?email=${encodeURIComponent(getValues("email"))}`);
        return;
      }
      if (getStatus(error) === 401) {
        setError("password", { message: "Invalid email or password." });
      } else {
        // Account locked (429), deactivated (403), network or server problems
        setFormError(getErrorMessage(error));
      }
    }
  });

  return (
    <AuthShell
      title="Log in"
      subtitle="Welcome back."
      footer={
        <div className="space-y-2">
          <p>
            New here?{" "}
            <Link
              to="/register"
              className="font-semibold text-brand-700 hover:underline"
            >
              Create an account
            </Link>
          </p>
          <p className="text-sm">
            Clinic staff logging in for the first time? Use &ldquo;Forgot
            password&rdquo; to set your password.
          </p>
        </div>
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
        <PasswordInput
          label="Password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-sm font-semibold text-brand-700 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {formError && (
          <p
            role="alert"
            className="rounded-control border border-danger/20 bg-danger-bg px-3 py-2 text-sm text-danger"
          >
            {formError}
          </p>
        )}

        <Button type="submit" fullWidth loading={isSubmitting}>
          Log in
        </Button>
      </form>
    </AuthShell>
  );
}
