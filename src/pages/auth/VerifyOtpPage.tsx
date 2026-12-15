import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { resendOtp, verifyOtp } from "@/api/auth";
import { AuthShell } from "@/components/auth/AuthShell";
import { OtpInput } from "@/components/auth/OtpInput";
import { Button, Input, useToast } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { useCountdown } from "@/hooks/useCountdown";
import { getErrorMessage, getStatus } from "@/lib/errors";
import { getPostVerifyPath } from "@/lib/routes";

const RESEND_COOLDOWN_SECONDS = 60;

export function VerifyOtpPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { refresh } = useAuth();

  const emailFromUrl = params.get("email") ?? "";
  // ?sent=1 means the code was just emailed (we came from registration), so start the resend cooldown
  const justSent = params.get("sent") === "1";

  const [email, setEmail] = useState(emailFromUrl);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const { seconds, start } = useCountdown(
    justSent ? RESEND_COOLDOWN_SECONDS : 0,
  );

  const handleCodeChange = (value: string) => {
    setCode(value);
    setError(null);
  };

  const handleVerify = async () => {
    if (!email) return setError("Enter the email you registered with.");
    if (code.length < 6) return setError("Enter the 6-digit code.");
    setVerifying(true);
    setError(null);
    try {
      await verifyOtp(email, code);
      // A successful verification also logs the person in, so load who they are
      const user = await refresh();
      if (user) {
        toast.success("Email verified. Welcome!");
        navigate(getPostVerifyPath(user), { replace: true });
      } else {
        toast.success("Email verified. Please log in.");
        navigate("/login", { replace: true });
      }
    } catch (e) {
      if (getStatus(e) === 409) {
        // "This account is already verified."
        toast.info("This account is already verified. Please log in.");
        navigate("/login", { replace: true });
        return;
      }
      setError(getErrorMessage(e));
      setCode("");
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!email) return setError("Enter your email first.");
    setResending(true);
    try {
      await resendOtp(email);
      toast.success("A new code is on its way.");
      setCode("");
      setError(null);
      start(RESEND_COOLDOWN_SECONDS);
    } catch (e) {
      // The server says "Please wait 42s before requesting another code." Use that number for our countdown.
      const wait = /wait (\d+)s/i.exec(getErrorMessage(e));
      if (getStatus(e) === 429 && wait) {
        start(Number(wait[1]));
      } else {
        toast.error(getErrorMessage(e));
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthShell
      title="Verify your email"
      subtitle={
        emailFromUrl
          ? `Enter the 6-digit code we sent to ${emailFromUrl}.`
          : "Enter the 6-digit code we sent to your email."
      }
      footer={
        <>
          Wrong account?{" "}
          <Link
            to="/register"
            className="font-semibold text-brand-700 hover:underline"
          >
            Register again
          </Link>
        </>
      }
    >
      <div className="space-y-5">
        {/* Only ask for the email if we do not already know it (for example the page was opened directly) */}
        {!emailFromUrl && (
          <Input
            label="Email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        )}

        <OtpInput
          value={code}
          onChange={handleCodeChange}
          disabled={verifying}
          hasError={!!error}
        />

        {error && (
          <p role="alert" className="text-center text-sm text-danger">
            {error}
          </p>
        )}

        <Button
          fullWidth
          loading={verifying}
          disabled={code.length < 6}
          onClick={handleVerify}
        >
          Verify email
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
              ? `Resend in ${seconds}s`
              : resending
                ? "Sending..."
                : "Resend code"}
          </button>
        </div>
        <p className="text-center text-xs text-muted">
          Codes expire after a few minutes and can only be used once.
        </p>
      </div>
    </AuthShell>
  );
}
