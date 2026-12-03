import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

// Logo and footer links point at the marketing site, where the journey starts.
const marketingUrl = process.env.NEXT_PUBLIC_MARKETING_URL || "/";

const AuthWrapper = ({ children }: Props) => {
  return (
    <div className="auth__wrapper">
      <div className="auth__wrapper__content bg-white z-10 relative">
        <div className="auth__wrapper__body">{children}</div>
        <footer className="auth__wrapper__footer text-center">
          <ul className="auth__wrapper__footer__nav">
            <li className="text-secondary font-xs">
              <a href={`${marketingUrl}/about`}>About</a>
            </li>
            <li className="text-secondary font-xs">
              <a href={`${marketingUrl}/pricing`}>Pricing</a>
            </li>
          </ul>
          <p className="mt-6 font-xs">
            &copy;
            <span className="ml-1">
              {new Date().getFullYear()} SellHustle. All Rights Reserved.
            </span>
          </p>
        </footer>
      </div>
      <div className="auth__wrapper__bg">
        <div className="auth__wrapper__slider text-center mt-32 px-10">
          <div className="-mt-3">
            <h4>SellHustle</h4>
            <p className="mt-2 w-full max-w-[430px] mx-auto">
              Create your store, list your products and get paid in the currency
              your customers use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthWrapper;
