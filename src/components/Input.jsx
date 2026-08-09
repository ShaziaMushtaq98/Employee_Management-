function Input({
  type,
  placeholder,
  value,
  onChange,
  inputRef,
}) {
  return (
    <input
      ref={inputRef}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="border p-2 rounded w-full mb-3"
    />
  );
}
export default Input;