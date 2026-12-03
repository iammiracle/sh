import { Popover } from "antd";
import { ReactNode } from "react";

type Props = {
  show: boolean;
  error?: string;
  overlayClass: "email" | "name" | "password";
  children: ReactNode;
};

/** Shared field-error popover; keeps the form's markup out of Register.tsx. */
const FieldPopover = ({ show, error, overlayClass, children }: Props) => (
  <Popover
    placement="topLeft"
    trigger="hover"
    overlayStyle={{ paddingBottom: "25px" }}
    overlayClassName={
      show
        ? `${overlayClass}-popover-visible bottom-1`
        : `${overlayClass}-popover-hidden`
    }
    content={
      show && error ? (
        <div style={{ maxWidth: "350px" }}>
          <p className="font-xs text-primary-blue_dark_1">{error}</p>
        </div>
      ) : null
    }
  >
    {children}
  </Popover>
);

export default FieldPopover;
