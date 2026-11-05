import { Input, Select } from "antd";
import { FC } from "react";

type TextInputProps = {
  onChange: (event: any) => void;
  onBlur?: (event: any) => void;
  value: string;
  name: string;
  hasError?: boolean | undefined;
  status?: boolean;
  labelTitle: string;
  placeholder?: string;
};

type SelectAndInputProps = {
  onChange: (event: any) => void;
  onBlur?: (event: any) => void;
  value: string;
  name: string;
  hasError?: boolean | undefined;
  status?: boolean;
  labelTitle: string;
  placeholder?: string;
  options: OptionProps[];
};
type OptionProps = {
  value: string;
  label: string;
};

export const TextInput: FC<TextInputProps> = ({
  onChange,
  onBlur,
  name,
  labelTitle,
  value = "",
  hasError = false,
  placeholder = "",
}) => {
  return (
    <div className="cm__form__input">
      <label htmlFor={name}>{labelTitle}</label>
      <input
        type="text"
        name={name}
        placeholder={placeholder}
        id={name}
        data-error={hasError}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
      />
    </div>
  );
};

export const EmailInput: FC<TextInputProps> = ({
  onChange,
  onBlur,
  name,
  labelTitle,
  value = "",
  hasError = false,
  placeholder = "",
}) => {
  return (
    <div className="cm__form__input cm__form__input__email">
      <label htmlFor={name}>{labelTitle}</label>
      <input
        type="text"
        name={name}
        value={value}
        placeholder={placeholder}
        data-error={hasError}
        id={name}
        onChange={onChange}
        onBlur={onBlur}
      />
    </div>
  );
};

export const PasswordInput: FC<TextInputProps> = ({
  onChange,
  onBlur,
  name,
  labelTitle,
  value = "",
  hasError = false,
  placeholder = "",
}) => {
  return (
    <div className="cm__form__input">
      <label htmlFor={name}>{labelTitle}</label>
      <Input.Password
        className="cm__form__input__password"
        name={name}
        value={value}
        placeholder={placeholder}
        status={hasError ? "error" : ""}
        id={name}
        onChange={onChange}
        onBlur={onBlur}
      />
    </div>
  );
};

const Option = Select.Option;

type PhoneNumberInputProps = {
  onCodeChange: (event: any) => void;
  onCodeBlur?: (event: any) => void;
  onPhoneChange: (event: any) => void;
  onPhoneBlur?: (event: any) => void;
  code: string;
  phoneNumber: string;

  hasPhoneError?: boolean | undefined;
  hasCodeError?: boolean | undefined;
  labelTitle: string;
};

export const PhoneNumberInput: FC<PhoneNumberInputProps> = ({
  onCodeChange,
  onPhoneChange,
  labelTitle,
  code,
  phoneNumber,
  onPhoneBlur,
  onCodeBlur,
  hasCodeError,
  hasPhoneError,
}) => {
  return (
    <div className="cm__form__input__phoneNumber">
      <label htmlFor="phone number">{labelTitle}</label>

      <Input.Group compact className="cm__form__input__phoneNumber__inputGroup">
        <Select
          status={hasCodeError ? "error" : ""}
          className="cm__form__input__phoneNumber__select"
          onChange={(value) => {
            onCodeChange(value);
          }}
          onBlur={onCodeBlur}
          placeholder="+234"
          defaultValue={"+234"}
        >
          <Option name="phoneCode" value="+234">
            +234
          </Option>
          <Option name="phoneCode" value="+254">
            +254
          </Option>
          <Option name="phoneCode" value="+46">
            +46
          </Option>
          <Option name="phoneCode" value="+51">
            +51
          </Option>
        </Select>
        <Input
        
          type={"number"}
          name="phoneNumber"
          className="cm__form__input__phoneNumber__input"
          placeholder="Enter you phone number"
          onChange={onPhoneChange}
          value={phoneNumber}
          onBlur={onPhoneBlur}
          status={hasPhoneError ? "error" : ""}
        />
      </Input.Group>
    </div>
  );
};
