import { createContext } from "react";

export const DialogContext = createContext({
  dialogRef: null,
  isDialogOpen: false,
  titleId: "",
  descriptionId: "",
  openId: "",
  openDialog: (): void => {},
  closeId: "",
  closeDialog: (): void => {},
});
