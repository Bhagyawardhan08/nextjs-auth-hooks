"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthCard, AuthForm, FormField } from "@/components/AuthFormUI";
import { useAuth } from "@/hooks/useAuth";
import { useLogin } from "@/hooks/useLogin";

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const { values, errors, apiError, isSubmitting, handleChange, handleSubmit } =
    useLogin();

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
      title="Welcome back"
      subtitle="Sign in to your account to continue."
      footerText="Don't have an account?"
      footerLinkLabel="Sign up"
      footerLinkHref="/signup"
    >
      <AuthForm
        apiError={apiError}
        isSubmitting={isSubmitting}
        submitLabel="Sign in"
        submittingLabel="Signing in..."
        onSubmit={handleSubmit}
      >
        <FormField
          id="login-email"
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
          id="login-password"
          name="password"
          label="Password"
          type="password"
          value={values.password}
          error={errors.password}
          placeholder="Enter your password"
          autoComplete="current-password"
          disabled={isSubmitting}
          onChange={handleChange}
        />
      </AuthForm>
    </AuthCard>
  );
}
