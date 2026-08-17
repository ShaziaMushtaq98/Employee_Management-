import { forwardRef } from "react";
const Input = forwardRef(function Input(
  {
    type = "text",
    placeholder,
    id,
    name,
    autoComplete,
    ...props
  },
  ref
) {
  return (
    <input
      ref={ref}
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      autoComplete={autoComplete}
      className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-2"
      {...props}
    />
  );
});

export default Input;