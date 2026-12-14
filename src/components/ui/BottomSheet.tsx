import type { ComponentProps } from "react";
import { Modal } from "./Modal";

/** A Modal that rises from the bottom on phones. Use for filters, pickers and forms. */
export function BottomSheet(
  props: Omit<ComponentProps<typeof Modal>, "variant">,
) {
  return <Modal {...props} variant="sheet" />;
}
