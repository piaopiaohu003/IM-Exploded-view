import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getPart } from "../data/catalog";

export interface CartLine {
  partNumber: string;
  qty: number;
}

interface AppStateValue {
  cart: CartLine[];
  cartCount: number;
  subtotal: number;
  addToCart: (partNumber: string, qty?: number) => void;
  removeFromCart: (partNumber: string) => void;
  setCartQty: (partNumber: string, qty: number) => void;
  clearCart: () => void;
  recentProductIds: string[];
  recordProduct: (productId: string) => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

const CART_KEY = "gpl.cart.v1";
const RECENT_KEY = "gpl.recent.v1";

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable in private browsing; the session still works.
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => {
    const stored = readJson<CartLine[]>(CART_KEY, []);
    return stored.filter(
      (line) =>
        typeof line.partNumber === "string" &&
        typeof line.qty === "number" &&
        Boolean(getPart(line.partNumber)),
    );
  });

  const [recentProductIds, setRecentProductIds] = useState<string[]>(() =>
    readJson<string[]>(RECENT_KEY, []).filter((id) => typeof id === "string").slice(0, 4),
  );
  const [cartOpen, setCartOpen] = useState(false);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  useEffect(() => writeJson(CART_KEY, cart), [cart]);
  useEffect(() => writeJson(RECENT_KEY, recentProductIds), [recentProductIds]);

  const addToCart = useCallback((partNumber: string, qty = 1) => {
    if (!getPart(partNumber)) return;
    setCart((current) => {
      const existing = current.find((line) => line.partNumber === partNumber);
      if (existing) {
        return current.map((line) =>
          line.partNumber === partNumber
            ? { ...line, qty: Math.min(99, line.qty + qty) }
            : line,
        );
      }
      return [...current, { partNumber, qty: Math.min(99, Math.max(1, qty)) }];
    });
  }, []);

  const removeFromCart = useCallback((partNumber: string) => {
    setCart((current) => current.filter((line) => line.partNumber !== partNumber));
  }, []);

  const setCartQty = useCallback((partNumber: string, qty: number) => {
    if (qty <= 0) {
      setCart((current) => current.filter((line) => line.partNumber !== partNumber));
      return;
    }
    setCart((current) =>
      current.map((line) =>
        line.partNumber === partNumber ? { ...line, qty: Math.min(99, qty) } : line,
      ),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const recordProduct = useCallback((productId: string) => {
    setRecentProductIds((current) => {
      const next = [productId, ...current.filter((id) => id !== productId)].slice(0, 4);
      if (next.length === current.length && next.every((id, index) => id === current[index])) {
        return current;
      }
      return next;
    });
  }, []);

  const value = useMemo<AppStateValue>(() => {
    const cartCount = cart.reduce((total, line) => total + line.qty, 0);
    const subtotal = cart.reduce((total, line) => {
      const part = getPart(line.partNumber);
      return total + (part ? part.price * line.qty : 0);
    }, 0);

    return {
      cart,
      cartCount,
      subtotal,
      addToCart,
      removeFromCart,
      setCartQty,
      clearCart,
      recentProductIds,
      recordProduct,
      cartOpen,
      openCart,
      closeCart,
    };
  }, [
    addToCart,
    cart,
    cartOpen,
    clearCart,
    closeCart,
    openCart,
    recentProductIds,
    recordProduct,
    removeFromCart,
    setCartQty,
  ]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateValue {
  const value = useContext(AppStateContext);
  if (!value) throw new Error("useAppState must be used inside AppStateProvider");
  return value;
}
