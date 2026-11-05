import Link from "next/link";
import * as Yup from "yup";
import { useFormik } from "formik";

import { Popover } from "antd";
import AuthHeader from "../common/AuthHeader";
import FormHeader from "../common/FormHeader";
import {
  EmailInput,
  PasswordInput,
  PhoneNumberInput,
  TextInput,
} from "../common/FormInputs";
import PrivacyCheckbox from "../common/PrivacyCheckbox";
import SubmitButton from "../common/SubmitButton";

export interface RegisterFormikValues {
  lastName: string;
  email: string;
  checked: boolean;
  password: string;
  phoneNumber: string;
  firstName: string;
  phoneCode: string;
}

const ValidationSchema = Yup.object({
  firstName: Yup.string().required("Please enter your first name."),
  lastName: Yup.string().required("Please enter your last name."),
  email: Yup.string()
    .email(
      "The email you entered is incorrect. Please enter a valid email address to continue"
    )
    .required("Please enter your Email."),
  checked: Yup.boolean().oneOf([true, null]),
  password: Yup.string()
    .required("Please enter your password")
    .min(8)
    .matches(
      /\S*(S*([a-zA-Z]S*[0-9])|([0-9]S*[a-zA-Z]))S*/,
      "Password should only contain letters and numbers"
    ),
  phoneNumber: Yup.string().required("Please enter your phone number"),
  phoneCode: Yup.string().required("Please enter your country phone code"),
});

interface RegisterProps {
  handleSubmit: (values: RegisterFormikValues) => void;
  messages?: string[];
  loading: boolean;
}

const Register = ({ handleSubmit, messages, loading }: RegisterProps) => {
  const formik = useFormik<RegisterFormikValues>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      checked: false,
      password: "",
      phoneNumber: "",
      phoneCode: "+234",
    },
    validationSchema: ValidationSchema,
    onSubmit: (values: RegisterFormikValues) => {
      if (
        /^(?:(?:\(?(?:00|\+)([1-4]\d\d|[1-9]\d?)\)?)?[\-\.\ \\\/]?)?((?:\(?\d{1,}\)?[\-\.\ \\\/]?){0,})(?:[\-\.\ \\\/]?(?:#|ext\.?|extension|x)[\-\.\ \\\/]?(\d+))?$/i.test(
          values.phoneCode + values.phoneNumber
        )
      ) {
        handleSubmit({
          ...values,
          phoneNumber: values.phoneCode + values.phoneNumber,
        });
      } else {
        formik.setFieldError(
          "phoneNumber",
          "Please provide a valid phone number"
        );
      }
    },
  });

  return (
    <div className="register">
      <AuthHeader />
      <FormHeader
        heading="Register"
        text="Let's get to know you, so you can start managing your hustle"
      />
      {messages &&
        messages.map((message) => (
          <div key={message} className="form__header mb-4">
            <p
              className="text-secondary font-bold"
              style={{
                fontWeight: 600,
                color: "red",
              }}
            >
              {message.toUpperCase()}
            </p>
          </div>
        ))}
      <form onSubmit={formik.handleSubmit}>
        {/* First Name */}
        <div className="flex flex-col md:flex-row justify-between w-full items-center my-0 md:my-7">
          <Popover
            placement="topLeft"
            trigger={"hover"}
            overlayStyle={{
              paddingBottom: "25px",
            }}
            overlayClassName={
              formik.touched.firstName &&
              (formik.errors.firstName?.length as number) > 0
                ? "name-popover-visible bottom-1"
                : "name-popover-hidden"
            }
            content={
              <>
                {formik.touched.firstName &&
                  (formik.errors.firstName?.length as number) > 0 && (
                    <div
                      style={{
                        maxWidth: "350px ",
                      }}
                    >
                      <p className="font-xs text-primary-blue_dark_1">
                        {formik.errors.firstName}
                      </p>
                    </div>
                  )}
              </>
            }
          >
            <div className="w-full  ">
              <TextInput
                labelTitle="First Name"
                name="firstName"
                placeholder="Enter your First Name"
                value={formik.values.firstName}
                hasError={
                  formik.touched.firstName &&
                  (formik.errors.firstName?.length as number) > 0
                }
                onChange={formik.handleChange}
              />
            </div>
          </Popover>

          <div />
          <span className="mt-7 md:mt-0 md:inline md:mx-[15px] "></span>
          <Popover
            placement="topLeft"
            trigger={"hover"}
            overlayStyle={{
              paddingBottom: "25px",
            }}
            overlayClassName={
              formik.touched.lastName &&
              (formik.errors.lastName?.length as number) > 0
                ? "name-popover-visible bottom-1"
                : "name-popover-hidden"
            }
            content={
              <>
                {formik.touched.lastName &&
                  (formik.errors.lastName?.length as number) > 0 && (
                    <div
                      style={{
                        maxWidth: "350px",
                      }}
                    >
                      <p className="font-xs text-primary-blue_dark_1">
                        {formik.errors.lastName}
                      </p>
                    </div>
                  )}
              </>
            }
          >
            <div className="w-full">
              <TextInput
                labelTitle="Last Name"
                name="lastName"
                placeholder="Enter your Last Name"
                value={formik.values.lastName}
                hasError={
                  formik.touched.lastName &&
                  (formik.errors.lastName?.length as number) > 0
                }
                onChange={formik.handleChange}
              />
            </div>
          </Popover>
        </div>
        <div className="mt-7 md:mt-0" />
        {/* Email */}
        <Popover
          placement="topLeft"
          trigger={"hover"}
          overlayStyle={{
            paddingBottom: "25px",
          }}
          overlayClassName={
            formik.touched.email && (formik.errors.email?.length as number) > 0
              ? "email-popover-visible bottom-1"
              : "email-popover-hidden"
          }
          content={
            <>
              {formik.touched.email &&
                (formik.errors.email?.length as number) > 0 && (
                  <div
                    style={{
                      maxWidth: "350px",
                    }}
                  >
                    <p className="font-xs text-primary-blue_dark_1">
                      {formik.errors.email}
                    </p>
                  </div>
                )}
            </>
          }
        >
          <div>
            <EmailInput
              labelTitle="Email"
              name="email"
              value={formik.values.email}
              hasError={
                formik.touched.email &&
                (formik.errors.email?.length as number) > 0
              }
              placeholder="Enter your email"
              onChange={formik.handleChange}
            />
          </div>
        </Popover>
        <div className="mt-7" />

        {/* Phone Number */}

        <Popover
          placement="topLeft"
          trigger={"hover"}
          overlayStyle={{
            paddingBottom: "25px",
          }}
          overlayClassName={
            (formik.touched.phoneNumber &&
              (formik.errors.phoneNumber?.length as number) > 0) ||
            (formik.touched.phoneCode &&
              (formik.errors.phoneCode?.length as number) > 0)
              ? "name-popover-visible bottom-1"
              : "name-popover-hidden"
          }
          content={
            <>
              {formik.touched.phoneNumber &&
                (formik.errors.phoneNumber?.length as number) > 0 && (
                  <div
                    style={{
                      maxWidth: "350px",
                    }}
                  >
                    <p className="font-xs text-primary-blue_dark_1">
                      {formik.errors.phoneNumber}
                    </p>
                  </div>
                )}
              {formik.touched.phoneCode &&
                (formik.errors.phoneCode?.length as number) > 0 && (
                  <div
                    style={{
                      maxWidth: "350px",
                    }}
                  >
                    <p className="font-xs text-primary-blue_dark_1">
                      {formik.errors.phoneCode}
                    </p>
                  </div>
                )}
            </>
          }
        >
          <div>
            <PhoneNumberInput
              labelTitle="Phone Number"
              phoneNumber={formik.values.phoneNumber}
              code={formik.values.phoneCode}
              hasCodeError={
                formik.touched.phoneCode &&
                (formik.errors.phoneCode?.length as number) > 0
              }
              hasPhoneError={
                formik.touched.phoneNumber &&
                (formik.errors.phoneNumber?.length as number) > 0
              }
              onPhoneChange={(e) => {
                formik.handleChange(e);
              }}
              onCodeChange={(e) => {
                formik.setFieldValue("phoneCode", e);
              }}
            />
          </div>
        </Popover>
        <div className="mt-7" />

        {/* Password */}
        <Popover
          placement="topLeft"
          trigger={"hover"}
          overlayStyle={{
            paddingBottom: "25px",
          }}
          overlayClassName={
            formik.touched.password &&
            (formik.errors.password?.length as number) > 0
              ? "password-popover-visible bottom-1"
              : "password-popover-hidden"
          }
          content={
            <>
              {formik.touched.password &&
                (formik.errors.password?.length as number) > 0 && (
                  <div
                    style={{
                      maxWidth: "350px",
                    }}
                  >
                    <p className="font-xs text-primary-blue_dark_1">
                      {formik.errors.password}
                    </p>
                  </div>
                )}
            </>
          }
        >
          <div>
            <PasswordInput
              labelTitle="Password"
              name="password"
              value={formik.values.password}
              hasError={
                formik.touched.password &&
                (formik.errors.password?.length as number) > 0
              }
              placeholder="Enter your password"
              onChange={formik.handleChange}
            />
          </div>
        </Popover>
        <div className="mt-7" />
        <PrivacyCheckbox
          hasError={
            formik.touched.checked &&
            (formik.errors.checked?.length as number) > 0
          }
          onChange={(event) =>
            formik.setFieldValue("checked", event.target.checked)
          }
          checked={formik.values.checked}
        />
        <div className="mt-7" />
        <SubmitButton title="Register Now" disabled={loading} />
        <div className="mt-7" />
        <h4 className="register__overline text-secondary">
          <span className="font-xs">or</span>
        </h4>
        <div className="mt-4" />
        <p className="text-secondary text-center font-base">
          Already have an account?
          <Link href="/login">
            <a className="ml-1 text-primary-blue_dark_2">Sign in instead</a>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
