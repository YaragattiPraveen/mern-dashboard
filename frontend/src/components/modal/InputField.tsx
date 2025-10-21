import React from "react";
import type { InputFieldProps } from "../Typescript/TypescriptTypes";

const InputField: React.FC<InputFieldProps> = ({
  field,
  register,
  errors,
  clearErrors,
  showPassword,
  setShowPassword,
}) => {
  const isPasswordField = field.type === "password";
  const isFileField = field.type === "file";
  const hasError = !!errors[field.name];
  const inputId = `input-${field.name}`;

  return (
    <div key={field.name} className="relative">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-gray-600"
      >
        {field.label}
      </label>

      <input
        id={inputId}
        type={
          isPasswordField
            ? showPassword[field.name]
              ? "text"
              : "password"
            : isFileField
            ? "file"
            : field.type
        }
        {...register(field.name, field.validation)}
        onChange={() => hasError && clearErrors(field.name)}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${inputId}-error` : undefined}
        className={`w-full border-b-2 py-1 outline-none focus:border-gray-700 ${
          hasError ? "border-red-500" : "border-gray-300"
        }`}
      />

      {isPasswordField && (
        <button
          type="button"
          onClick={() =>
            setShowPassword((prev) => ({
              ...prev,
              [field.name]: !prev[field.name],
            }))
          }
          className="absolute right-0 top-1/2 -translate-y-1/2 px-2 text-gray-500 hover:text-gray-700 focus:outline focus:outline-2 focus:outline-blue-500"
          aria-label={
            showPassword[field.name] ? "Hide password" : "Show password"
          }
        >
          {showPassword[field.name] ? "🙈" : "👁️"}
        </button>
      )}

      {hasError && (
        <p
          id={`${inputId}-error`}
          className="text-red-500 text-sm mt-1"
          role="alert"
        >
          {errors[field.name]?.message as string}
        </p>
      )}
    </div>
  );
};

export default InputField;
