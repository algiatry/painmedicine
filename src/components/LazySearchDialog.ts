import { lazy } from "react";
import { fetchEntries } from "@/lib/searchEntries";

// Start the public index and dialog chunk together, only on the first open.
// The dialog consumes the same promise and presents its normal retry UI.
export default lazy(() => {
  void fetchEntries().catch(() => {});
  return import("./SearchDialog");
});
