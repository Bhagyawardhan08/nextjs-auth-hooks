"use client";

import { useCallback, useState, type ChangeEvent, type FormEvent } from "react";
import { useAuth } from "@/hooks/useAuth";
import { delay, isValidEmail } from "@/lib/authHelpers";

export interface SignupValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export type SignupFieldErrors = Partial<Record<keyof SignupValues, string>>;

export interface UseSignupReturn {
  values: SignupValues;
  errors: SignupFieldErrors;
  apiError: string | null;
  isSubmitting: boolean;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
}

const INITIAL_VALUES: SignupValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const MIN_PASSWORD_LENGTH = 6;

function validateSignup(values: SignupValues): SignupFieldErrors {
  const errors: SignupFieldErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

export function useSignup(): UseSignupReturn {
  const { login } = useAuth();
  const [values, setValues] = useState<SignupValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<SignupFieldErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const field = name as keyof SignupValues;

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
      const validationErrors = validateSignup(values);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setErrors({});
      setIsSubmitting(true);

      try {
        // Simulate async signup API latency (~1200ms).
        await delay(1200);

        const trimmedEmail = values.email.trim();

        // Mock failure case for an already-registered email.
        if (trimmedEmail.toLowerCase() === "taken@example.com") {
          setApiError("Email already registered.");
          return;
        }

        // Mock success response and establish session via AuthContext.
        login({
          id: crypto.randomUUID(),
          name: values.name.trim(),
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
