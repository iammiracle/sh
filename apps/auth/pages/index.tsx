import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/router";

/**
 * The marketing site is the public entry point; the onboarding app starts at
 * sign-in, so `/` only forwards to the login screen.
 */
export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login");
  }, [router]);

  return (
    <p className="p-8">
      Redirecting to <Link href="/login">sign in</Link>…
    </p>
  );
}
