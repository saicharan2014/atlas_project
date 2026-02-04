import CommonInput from "../CommonInput";
import CommonSelect from "../CommonSelect";

export default function DynamicForm({
  columns,
  form,
  onChange,
  editingItem = null,
  isAddingRole = false,
}) {
  console.log(columns, "columns_in_DynamicForm");
  console.log(form, "form in DynamicForm");
  return (
    <>
      {columns.map((col) => {
        // ❌ hide field if configured
        if (col.hideInForm) return null;

        if (isAddingRole && col.key === "status") return null;
        // ✅ SELECT
        // if (col.type === "select") {
        //   return (
        //     <CommonSelect
        //       key={col.key}
        //       name={col.key}
        //       value={form[col.key]}
        //       options={col.options || []}
        //       onChange={onChange}
        //     />
        //   );
        // }

        if (col.type === "select") {
          return (
            <CommonSelect
              key={col.key}
              name={col.key}
              value={form[col.key]}
              options={col.options || []}
              multiple={col.multiple}
              onChange={(name, value) => {
                onChange(name, value);

                // if (col.displayKey) {
                //   const selected = col.options?.find(
                //     (opt) => opt.value === value,
                //   );
                //   onChange(col.displayKey, selected?.label || "");
                // }
                if (col.displayKey && !col.multiple) {
                  const selected = col.options?.find(
                    (opt) => opt.value === value,
                  );
                  onChange(col.displayKey, selected?.label || "");
                }
              }}
            />
          );
        }

        // ✅ INPUT (default)
        return (
          <CommonInput
            key={col.key}
            name={col.key}
            type={col.inputType || "text"}
            placeholder={col.label}
            value={form[col.key]}
            disabled={col.disabledOnEdit && Boolean(editingItem)}
            onChange={onChange}
          />
        );
      })}
    </>
  );
}
