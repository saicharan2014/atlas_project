export default function CommonInput({
  label,
  name,
  value,
  placeholder,
  type = "text",
  disabled = false,
  onChange,
}) {
  return (
    <input
      type={type}
      name={name}
      disabled={disabled}
      placeholder={placeholder || label}
      value={value || ""}
      onChange={(e) => onChange(name, e.target.value)}
      className="w-full border p-2 rounded mb-3"
    />
  );
}
