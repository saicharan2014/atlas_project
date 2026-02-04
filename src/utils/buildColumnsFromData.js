// export const buildColumnsFromData = (data) => {
//   if (!Array.isArray(data) || data.length === 0) return [];

//   const keys = Object.keys(data[0]);
//   const formatLabel = (text) =>
//     text.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

//   return keys
//     .filter((key) => key !== "id") // hide id everywhere
//     .map((key) => {
//       const lowerKey = key.toLowerCase();

//       // 🔹 STATUS → dropdown
//       if (lowerKey.includes("status")) {
//         return {
//           key,
//           label: formatLabel(key),
//           type: "select",
//           options: ["Active", "Inactive"],
//         };
//       }

//       // 🔹 EMAIL → email input
//       if (lowerKey.includes("email")) {
//         return {
//           key,
//           label: formatLabel(key),
//           type: "input",
//           inputType: "email",
//         };
//       }

//       // 🔹 USERNAME
//       if (lowerKey === "username") {
//         return {
//           key,
//           label: "Username",
//           type: "input",
//           disabledOnEdit: true,
//         };
//       }

//       // 🔹 ROLE
//       if (lowerKey === "role") {
//         return {
//           key,
//           label: "Role",
//           type: "input",
//           disabledOnEdit: true,
//         };
//       }

//       // 🔹 PHONE NUMBER
//       if (lowerKey.includes("phone")) {
//         return {
//           key,
//           label: "Phone",
//           type: "input",
//           inputType: "tel",
//         };
//       }

//       // 🔹 WEBSITE
//       if (lowerKey.includes("website")) {
//         return {
//           key,
//           label: "Website",
//           type: "input",
//           inputType: "url",
//         };
//       }

//       // 🔹 NAME (users & companies)
//       if (lowerKey === "name") {
//         return {
//           key,
//           label: "Name",
//           type: "input",
//         };
//       }

//       // 🔹 DEFAULT FIELD
//       return {
//         key,
//         label: formatLabel(key),
//         type: "input",
//       };
//     });
// };
export const buildColumnsFromData = (
  data,
  {
    roleOptions = [],
    companyOptions = [],
    isAddUser = false,
    propertyOptions = [],
  } = {},
) => {
  if (!Array.isArray(data) || data.length === 0) return [];

  const keys = Object.keys(data[0]);

  const formatLabel = (text) =>
    text.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  console.log(roleOptions, " roleOptions in buildColumnsFromData");
  console.log(data, "data in rows");

  const autoColumns = keys
    // .filter((key) => !["id", "role_id"].includes(key))
    .filter((key) => {
      // ❌ always remove id
      if (key === "role_id" || key == "id") return false;

      // ❌ remove status & role_id only while adding user
      if (isAddUser && ["status"].includes(key)) return false;
      // if (isAddRole && ["status"].includes(key)) return false;
      return true;
    })
    .map((key) => {
      const lowerKey = key.toLowerCase();
      console.log(lowerKey, " lowerKey in buildColumnsFromData");
      // 🔹 STATUS
      if (lowerKey.includes("status")) {
        return {
          key,
          label: formatLabel(key),
          type: "select",
          options: [
            { label: "Active", value: 1 },
            { label: "Inactive", value: 0 },
          ],
        };
      }

      // // 🔹 ROLE (from getRoles API)
      // if (lowerKey === "role_id") {
      //   return {
      //     key: "role_id",
      //     label: "Role",
      //     type: "select",
      //     options: roleOptions,
      //     hideInTable: true, // ✅ IMPORTANT
      //   };
      // }

      // 🔹 ROLE DISPLAY (table only)
      // if (lowerKey === "role") {
      //   return {
      //     key: "role",
      //     label: "Role",
      //     hideInTable: true, // ✅ IMPORTANT
      //     type: "select",
      //     options: roleOptions,
      //   };
      // }
      // if (lowerKey === "role") {
      //   return {
      //     key: "role", // 👈 important
      //     label: "Role",
      //     type: "select",
      //     options: roleOptions,
      //   };
      // }

      // 🔹 COMPANY (from backend)
      if (
        lowerKey === "company" ||
        lowerKey === "company_name" ||
        lowerKey === "company_id"
      ) {
        return {
          key,
          label: "Company",
          type: "select",
          options: companyOptions,
        };
      }
      // 🔹 ROLE
      // 🔹 ROLE
      if (lowerKey === "role") {
        return {
          key: "role_id", // ✅ backend field
          label: "Role",
          type: "select",
          options: roleOptions, // [{label, value}]
          displayKey: "role", // 👈 table display field
          tableKey: "role",
          hideInTable: true,
        };
      }

      // 🔹 EMAIL
      if (lowerKey.includes("email")) {
        return {
          key,
          label: formatLabel(key),
          type: "input",
          inputType: "email",
        };
      }

      // 🔹 USERNAME
      if (lowerKey === "username") {
        return {
          key,
          label: "Username",
          type: "input",
          disabledOnEdit: true,
        };
      }

      // 🔹 PHONE
      if (lowerKey.includes("phone")) {
        return {
          key,
          label: "Phone",
          type: "input",
          inputType: "tel",
        };
      }

      // 🔹 WEBSITE
      if (lowerKey.includes("website")) {
        return {
          key,
          label: "Website",
          type: "input",
          inputType: "url",
        };
      }

      // 🔹 NAME
      if (lowerKey === "name") {
        return {
          key,
          label: "Name",
          type: "input",
        };
      }

      if (lowerKey === "role_name") {
        return {
          key,
          label: "Role Name",
          type: "input",
        };
      }

      if (lowerKey === "property_ids") {
        return {
          key,
          label: "Properties",
          type: "select",
          multiple: true,
          options: propertyOptions,
          hideInTable: true,
        };
      }

      // 🔹 DEFAULT
      return {
        key,
        label: formatLabel(key),
        type: "input",
      };
    });
  // const manualColumns = [];

  // // 🔹 properties (not in users API)
  // if (propertyOptions.length > 0) {
  //   manualColumns.push({
  //     key: "property_ids",
  //     label: "Properties",
  //     type: "select",
  //     multiple: true,
  //     options: propertyOptions,
  //     hideInTable: true,
  //   });
  // }
  return [...autoColumns];
};
