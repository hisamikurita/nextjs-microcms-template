import { useContext } from "react";
import { DialogContext } from "@/context/dialog";

export const useDialog = () => {
  const context = useContext(DialogContext);

  return context;
};
