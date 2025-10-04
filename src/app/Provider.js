// app/providers.tsx
"use client";

import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "@/store/store"; // Adjust path to your store
import Navbar from "@/components/Navbar"; // Adjust path to your component

export default function Providers({ children }) {
  return <Provider store={store}>{children}</Provider>;
}
