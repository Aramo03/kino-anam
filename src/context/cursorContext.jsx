import React, { createContext, useState } from "react";

export const CursorContext = createContext();


export default function CursorContextProvider({ children }) {
  const [cursorType, setCursorType] = useState("blue");

  return (
    <CursorContext.Provider value={{ cursorType, setCursorType }}>
      {children}
    </CursorContext.Provider>
  );
}
