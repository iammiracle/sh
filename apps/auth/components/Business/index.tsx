import { useCreateStore } from "@/hooks/business";
import React, { useEffect } from "react";
import Message from "../common/Message";
import Business, { FormikValues } from "./Business";

const BusinessContainer = () => {
  // Create store
  const { data, loading, handleCreateStore } = useCreateStore();

  const handleSubmit = (values: FormikValues) => {
    handleCreateStore(values.businessName);
  };

  useEffect(() => {
    if (loading) {
      Message({
        key: "createTenantMutationLoader",
        type: "LOADING",
        value: "creating",
      });
    } else {
      Message.destroy("createTenantMutationLoader");
    }
  }, [loading]);

  return (
    <Business
      handleSubmit={handleSubmit}
      loading={loading || data?.createStore?.ok === true}
    />
  );
};

export default BusinessContainer;
