import { createContext, useContext } from "react";
import { useKrafts } from "../hooks/useKrafts";

const KraftContext = createContext();

export function KraftProvider({ children }) {
  const kraftsHook = useKrafts();
  return (
    <KraftContext.Provider value={kraftsHook}>{children}</KraftContext.Provider>
  );
}

export function useKraftContext() {
  return useContext(KraftContext);
}
