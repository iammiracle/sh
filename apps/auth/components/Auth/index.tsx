import { useRouter } from "next/router";
import React, { ReactNode, useEffect, useState } from "react";
import { useAppDispatch } from "@/redux/hooks/hooks";
import { LOGIN } from "@/redux/auth/auth.reducer";

interface AuthComponentProps {
  children: ReactNode;
}

/**
 * Client-side guard for onboarding steps that require a session.
 *
 * The session itself is an HttpOnly cookie held by the API; this only checks
 * that the visitor completed the login step (the non-sensitive display
 * profile is kept locally so the UI can render without decoding a token).
 */
const AuthComponent = ({ children }: AuthComponentProps) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const rawUser = localStorage.getItem("user");
    if (!rawUser) {
      router.replace("/register");
      return;
    }

    try {
      const user = JSON.parse(rawUser);
      dispatch(
        LOGIN({
          domains: "",
          tenants: [],
          userDetails: {
            email: user.email,
            phoneNumber: user.phoneNumber,
          },
        })
      );
      // Browser-only guard: the initial paint is intentionally empty until
      // the local profile is checked.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAllowed(true);
    } catch {
      localStorage.removeItem("user");
      router.replace("/register");
    }
  }, [dispatch, router]);

  return allowed ? <>{children}</> : null;
};

export default AuthComponent;
