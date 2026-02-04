export default function useSaveHandler({
  dataSetter,
  form,
  setForm,
  editingItem,
  setEditingItem,
  closeModal,
  validate,
  entityName,
  apiAdd,
  apiUpdate,
  mapResponseToItem,
}) {
  const normalizeUserResponse = (apiData) => {
    // edit user
    if (apiData?.id) {
      return {
        ...apiData,

        ...(apiData.properties?.length > 0 && {
          properties: apiData.properties,
        }),
      };
    }

    // add user
    if (apiData?.user) {
      return {
        ...apiData.user,
        ...(apiData.properties?.length > 0 && {
          properties: apiData.properties,
        }),
      };
    }

    return apiData;
  };

  const handleSave = async () => {
    const { toast } = await import("react-toastify");
    console.log(form, "form in useSaveHandler");
    const error = validate(form);
    if (error) {
      toast.error(error);
      return;
    }
    console.log(editingItem, "editingItem in useSaveHandler");
    // try {
    //   if (editingItem) {
    //     const updated = await apiUpdate(editingItem.id, form);

    //     dataSetter((prev) =>
    //       prev.map((i) => (i.id === editingItem.id ? updated : i)),
    //     );

    //     toast.success(`${entityName} updated ✅`);
    //   } else {
    //     const created = await apiAdd(form);
    //     console.log(created, "ccccccccccc");
    //     dataSetter((prev) => [...prev, created]);
    //     toast.success(`${entityName} added ✅`);
    //   }
    try {
      console.log(form.id, "form.id in useSaveHandler");
      if (editingItem) {
        console.log(editingItem, "editingItem");
        console.log(editingItem.id, "editingItem");
        //let form1 = form;
        console.log(form, "form before is_active");

        let form1 = {
          ...form,
          is_active: form.status === "Active" ? 1 : 0,
        };
        console.log(form1, "form1_AFTER_is_active");

        const res = await apiUpdate(editingItem.id, form1);
        console.log(res, "reeeesss");
        // const updatedItem = res?.data ?? res;
        const normalized = normalizeUserResponse(res?.data ?? res);
        const finalItem = mapResponseToItem
          ? mapResponseToItem(normalized)
          : normalized;

        dataSetter((prev) =>
          prev.map((i) => (i.id === editingItem.id ? finalItem : i)),
        );
        toast.success(`${entityName} updated ✅`);
      } else {
        const res = await apiAdd(form);
        // console.log(res, "resss");
        // let createdItem = res?.data;
        // console.log(createdItem, "createdItemid");
        const normalized = normalizeUserResponse(res?.data);
        // if (!createdItem?.data?.user?.id) {
        //   throw new Error("Invalid API response");
        // }
        // if (isAddingRole == true) {
        //   const { status, ...rest } = createdItem;
        //   createdItem = rest;
        // }clg
        // console.log(first)

        const finalItem = mapResponseToItem
          ? mapResponseToItem(normalized)
          : normalized;
        console.log(finalItem, "finalItem");
        console.log(normalized, "normalized");
        dataSetter((prev) => [...prev, finalItem]);

        // toast.success(`${entityName} added ✅`);
        toast.success(res.message || `${entityName} added ✅`);
      }
      setForm({});
      setEditingItem(null);
      closeModal();
    } catch (err) {
      toast.error(`Failed to save ${entityName} ❌`);
      console.error(err);
    }
  };

  return { handleSave };
}
