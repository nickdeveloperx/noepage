/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from "react";

const QuoteContext = createContext(null);

export const QuoteProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [preselected, setPreselected] = useState(null);

  const openQuote = (serviceTitle) => {
    setPreselected(serviceTitle || null);
    setOpen(true);
  };

  const closeQuote = () => setOpen(false);

  return (
    <QuoteContext.Provider value={{ open, preselected, openQuote, closeQuote }}>
      {children}
    </QuoteContext.Provider>
  );
};

export const useQuote = () => useContext(QuoteContext);
