"use client";

import { useActionState, useState } from "react";
import { loginAction, type LoginState } from "@/app/ops-portal/login/actions";
import { EyeIcon } from "@/components/ui/icons";

const initialState: LoginState = {};

export function LoginForm({
  csrfToken,
  nextPath,
}: {
  csrfToken: string;
  nextPath: string;
}) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="mt-8 space-y-4">
      <input type="hidden" name="csrfToken" value={csrfToken} />
      <input type="hidden" name="nextPath" value={nextPath} />

      <div>
        <label htmlFor="login-email" className="admin-label">
          Email address
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          maxLength={190}
          className="admin-input"
          placeholder="ops@instantservices247.co.uk"
        />
      </div>

      <div>
        <label htmlFor="login-password" className="admin-label">
          Password
        </label>
        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            minLength={8}
            maxLength={200}
            className="admin-input pr-11"
            placeholder="Enter your password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-500 hover:text-slate-800"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            <EyeIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="admin-btn-primary w-full py-2.5"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>

      <p className="text-center text-xs leading-5 text-slate-500">
        Protected by rate limiting, account lockout and a short-lived signed
        session. Access is restricted to authorised personnel.
      </p>
    </form>
  );
}
