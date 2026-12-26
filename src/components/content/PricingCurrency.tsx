"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Currency = "ngn" | "usd";

type PricingCurrencyValue = {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
};

const PricingCurrencyContext = createContext<PricingCurrencyValue | null>(null);

/** Shares the ₦ / $ choice between package prices and care plan prices. */
export function PricingCurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("ngn");

  return (
    <PricingCurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </PricingCurrencyContext.Provider>
  );
}

export function usePricingCurrency() {
  const context = useContext(PricingCurrencyContext);
  if (!context) {
    throw new Error("usePricingCurrency must be used inside PricingCurrencyProvider");
  }
  return context;
}
