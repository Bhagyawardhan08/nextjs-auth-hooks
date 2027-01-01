"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthCard, AuthForm, FormField } from "@/components/AuthFormUI";
import { useAuth } from "@/hooks/useAuth";
import { useSignup } from "@/hooks/useSignup";

export default function SignupPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const { values, errors, apiError, isSubmitting, handleChange, handleSubmit } =
    useSignup();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || isAuthenticated) {
    return (
      <main className="flex flex-1 items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Checking session...
        </p>
      </main>
    );
  }

  return (
    <AuthCard
      title="Create an account"
      subtitle="Enter your details below to get started."
      footerText="Already have an account?"
      footerLinkLabel="Sign in"
      footerLinkHref="/login"
    >
      <AuthForm
        apiError={apiError}
        isSubmitting={isSubmitting}
        submitLabel="Create account"
        submittingLabel="Creating account..."
        onSubmit={handleSubmit}
      >
        <FormField
          id="signup-name"
          name="name"
          label="Full name"
          type="text"
          value={values.name}
          error={errors.name}
          placeholder="Jane Doe"
          autoComplete="name"
          disabled={isSubmitting}
          onChange={handleChange}
        />

        <FormField
          id="signup-email"
          name="email"
          label="Email"
          type="email"
          value={values.email}
          error={errors.email}
          placeholder="you@example.com"
          autoComplete="email"
          disabled={isSubmitting}
          onChange={handleChange}
        />

        <FormField
          id="signup-password"
          name="password"
          label="Password"
          type="password"
          value={values.password}
          error={errors.password}
          placeholder="At least 6 characters"
          autoComplete="new-password"
          disabled={isSubmitting}
          onChange={handleChange}
        />

        <FormField
          id="signup-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          type="password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          disabled={isSubmitting}
          onChange={handleChange}
        />
      </AuthForm>
    </AuthCard>
  );
}
