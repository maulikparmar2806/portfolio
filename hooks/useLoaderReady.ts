"use client";

import { createContext, useContext } from "react";

/** `false` while the intro loader still covers the page; `true` outside any loader. */
export const LoaderReadyContext = createContext(true);

export function useLoaderReady() {
  return useContext(LoaderReadyContext);
}
