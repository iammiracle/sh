import { useRouter } from "next/router";
import React, { ReactNode, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/hooks";
import { LOGIN } from "@/redux/auth/auth.reducer";

interface AuthComponentProps {
  children: ReactNode;
}

const AuthComponent = ({ children }: AuthComponentProps) => {
  const router = useRouter();

  const refreshToken = useAppSelector((state) => state.auth.refreshToken);
  const dispatch = useAppDispatch();

  //Get tokens from localstorage
  const getUser = (): {
    refreshToken: string;
    user: { email: string; phoneNumber: string };
  } | null => {
    const refreshToken = localStorage.getItem("refreshToken");
    const user = localStorage.getItem("user");
    if (refreshToken as string) {
      return {
        refreshToken: refreshToken as string,
        user: user ? JSON.parse(user) : null,
      };
    }

    return null;
  };
  useEffect(() => {
    if (!refreshToken || refreshToken === "") {
      const getUserData = getUser();
      if (getUserData) {
        dispatch(
          LOGIN({
            accessToken: "",
            refreshToken: getUserData.refreshToken,
            domains: "",
            tenants: [],
            userDetails: getUserData?.user,
          })
        );
      } else {
        // No saved session: send the visitor to sign up.
        router.replace("/register");
      }
    }
  }, [refreshToken]);

  if (refreshToken) {
    return <>{children}</>;
  }
  return <></>;
};

export default AuthComponent;
