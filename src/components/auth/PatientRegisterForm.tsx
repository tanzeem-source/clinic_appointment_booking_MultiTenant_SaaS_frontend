import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerPatient } from "@/api/auth";
import { Button, Input, PasswordInput, useToast } from "@/components/ui";
import { getErrorMessage, getStatus } from "@/lib/errors";
import {
  patientRegisterSchema,
  type PatientRegisterForm,
} from "@/lib/validation";

export function PatientRegisterForm() {
  const navigate = useNavigate();
  const toast = useToast();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PatientRegisterForm>({
    resolver: zodResolver(patientRegisterSchema),
    defaultValues: { name: "", email: "", password: "", phone: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await registerPatient({
        name: values.name,
        email: values.email,
        password: values.password,
        phone: values.phone || undefined, // the server rejects an empty string, so leave it out
      });
      toast.success(
        "Account created. Check your email for the verification code.",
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
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Input
        label="Full name"
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        label="Mobile number (optional)"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <PasswordInput
        label="Password"
        autoComplete="new-password"
        hint="At least 8 characters, with one uppercase letter and one number."
        error={errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" fullWidth loading={isSubmitting}>
        Create account
      </Button>
    </form>
  );
}
