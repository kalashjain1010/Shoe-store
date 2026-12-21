import { createAction } from "@reduxjs/toolkit";

// Dispatched on the client with whatever was persisted in localStorage.
export const hydrate = createAction("app/hydrate");
