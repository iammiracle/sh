import {
  ChangeEventHandler,
  CSSProperties,
  FC,
  FocusEventHandler,
  HTMLInputTypeAttribute
} from 'react'

type TextInputProps = {
  onChange: ChangeEventHandler<HTMLInputElement>
  onBlur?: FocusEventHandler<HTMLInputElement>
  name: string
  labelTitle?: string
  placeholder?: string
  isOptional?: boolean
  style?: CSSProperties
  value?: string | number
  disabled?: boolean
  type?: HTMLInputTypeAttribute
}

const TextInput: FC<TextInputProps> = ({
  onChange,
  onBlur,
  name,
  value,
  labelTitle,
  style = {},
  isOptional = false,
  placeholder = '',
  disabled,
  type = 'text'
}: TextInputProps) => {
  return (
    <div>
      <div className="common__text__field">
        {labelTitle && (
          <label
            htmlFor={name}
            className="common__text__field__label"
            id={name}
          >
            {labelTitle}
            {isOptional && (
              <span className="ml-1 text-primary-blue_dark_2">(Optional)</span>
            )}
          </label>
        )}
        <input
          type={type}
          name={name}
          id={name}
          className="common__text__field__input cm-border"
          onChange={onChange}
          placeholder={placeholder}
          onBlur={onBlur}
          value={value}
          style={style}
          disabled={disabled}
        />
      </div>
    </div>
  )
}

export default TextInput
