"use client";

import { useCallback, useState, type ChangeEvent, type FormEvent } from "react";
import { useAuth } from "@/hooks/useAuth";
import { delay, isValidEmail } from "@/lib/authHelpers";

export interface LoginValues {
  email: string;
  password: string;
}

export type LoginFieldErrors = Partial<Record<keyof LoginValues, string>>;

export interface UseLoginReturn {
  values: LoginValues;
  errors: LoginFieldErrors;
  apiError: string | null;
  isSubmitting: boolean;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
}

const INITIAL_VALUES: LoginValues = {
  email: "",
  password: "",
};

function validateLogin(values: LoginValues): LoginFieldErrors {
  const errors: LoginFieldErrors = {};

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function useLogin(): UseLoginReturn {
  const { login } = useAuth();
  const [values, setValues] = useState<LoginValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LoginFieldErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const field = name as keyof LoginValues;

    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear the edited field's error and any previous API error on input.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
    setApiError(null);
  }, []);

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setApiError(null);

      // Run client-side validation before simulating the API request.
      const validationErrors = validateLogin(values);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setErrors({});
      setIsSubmitting(true);

      try {
        // Simulate async login API latency (~1000ms).
        await delay(1000);

        // Mock failure case for invalid credentials.
        if (values.password === "wrong") {
          setApiError("Invalid email or password.");
          return;
        }

        // Mock success response and persist the authenticated user via AuthContext.
        const trimmedEmail = values.email.trim();
        const fallbackName = trimmedEmail.split("@")[0] || "User";

        login({
          id: crypto.randomUUID(),
          name: fallbackName,
          email: trimmedEmail,
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [login, values]
  );

  return {
    values,
    errors,
    apiError,
    isSubmitting,
    handleChange,
    handleSubmit,
  };
}
