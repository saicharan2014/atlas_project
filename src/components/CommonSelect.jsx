// export default function CommonSelect({ name, value, options = [], onChange }) {
//   return (
//     <select
//       className="w-full border p-2 rounded mb-4"
//       value={value}
//       onChange={(e) => onChange(name, e.target.value)}
//     >
//       {options.map((opt) => (
//         <option key={opt} value={opt}>
//           {opt}
//         </option>
//       ))}
//     </select>
//   );
// }
export default function CommonSelect({
  name,
  value,
  options = [],
  onChange,
  multiple = false,
}) {
  console.log(options, "options in CommonSelect");
  console.log("select value:", value);
  console.log("options:", options);

  if (multiple) {
    return (
      <>
        <h1 className="text-lg font-semibold text-gray-800 mb-2">Properties</h1>

        <div className="border rounded p-3 mb-4 max-h-40 overflow-y-auto">
          {options.map((opt) => {
            // const optionValue = String(opt.value);
            const optionValue = Number(opt.value);

            const checked = value?.includes(optionValue);

            return (
              <label
                key={optionValue}
                className="flex items-center gap-2 mb-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  value={optionValue}
                  checked={checked}
                  onChange={(e) => {
                    let updated = Array.isArray(value) ? [...value] : [];

                    if (e.target.checked) {
                      updated.push(optionValue);
                    } else {
                      updated = updated.filter((v) => v !== optionValue);
                    }
                    console.log(updated, "updated");
                    onChange(name, updated);
                  }}
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <select
      className="w-full border p-2 rounded mb-4"
      value={value ?? ""}
      onChange={(e) => onChange(name, e.target.value)}
    >
      <option value="">Select</option>

      {options.map((opt) => {
        // supports both string & object
        // const optionValue = typeof opt === "object" ? opt.value : opt;

        // const optionLabel = typeof opt === "object" ? opt.label : opt;
        let optionValue;
        let optionLabel;

        if (typeof opt === "object") {
          // 🔥 convert 1 / 0 → Active / Inactive
          if (opt.value === 1) {
            optionValue = "Active";
            optionLabel = opt.label ?? "Active";
          } else if (opt.value === 0) {
            optionValue = "Inactive";
            optionLabel = opt.label ?? "Inactive";
          } else {
            optionValue = opt.value;
            optionLabel = opt.label;
          }
        } else {
          optionValue = opt;
          optionLabel = opt;
        }
        return (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        );
      })}
    </select>
  );
}
