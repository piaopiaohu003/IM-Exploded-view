import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { getPart } from "../data/catalog";
import { useAppState } from "../state/AppState";
import { formatPrice } from "../utils/format";
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  QuoteIcon,
} from "./Icons";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, subtotal, setCartQty, removeFromCart, clearCart, cartCount } = useAppState();
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.classList.remove("no-scroll");
    };
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div className="drawer-layer">
      <button type="button" className="drawer-backdrop" aria-label="Close cart" onClick={onClose} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-head">
          <div>
            <span className="eyebrow">Parts list</span>
            <h2 id="cart-title">Your selected parts</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <span className="empty-icon">
              <QuoteIcon />
            </span>
            <h3>No parts selected yet</h3>
            <p>Use the graphical navigator or part search to find a part, then add it to this list.</p>
            <Link className="button button-primary" to="/search" onClick={onClose}>
              Search parts <ArrowRightIcon />
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-lines">
              {cart.map((line) => {
                const part = getPart(line.partNumber);
                if (!part) return null;
                return (
                  <div className="cart-line" key={line.partNumber}>
                    <div className="cart-line-copy">
                      <span className="part-number">P/N {part.partNumber}</span>
                      <Link to={`/part/${encodeURIComponent(part.partNumber)}`} onClick={onClose}>
                        {part.name}
                      </Link>
                      <span>{formatPrice(part.price)} each · indicative</span>
                    </div>
                    <div className="qty-stepper" aria-label={`Quantity for ${part.name}`}>
                      <button
                        type="button"
                        onClick={() => setCartQty(part.partNumber, line.qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        <MinusIcon />
                      </button>
                      <span aria-live="polite">{line.qty}</span>
                      <button
                        type="button"
                        onClick={() => setCartQty(part.partNumber, line.qty + 1)}
                        aria-label="Increase quantity"
                      >
                        <PlusIcon />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeFromCart(part.partNumber)}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="cart-summary">
              <div className="cart-summary-row">
                <span>{cartCount} item{cartCount === 1 ? "" : "s"}</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="cart-note">
                Indicative demonstration pricing. No payment is taken and no order is submitted.
              </p>
              <button type="button" className="button button-primary button-block" onClick={() => setQuoteOpen(true)}>
                Request a quote <QuoteIcon />
              </button>
              <button type="button" className="text-button" onClick={clearCart}>
                Clear parts list
              </button>
            </div>
          </>
        )}
      </aside>

      {quoteOpen && (
        <QuoteModal
          onClose={() => setQuoteOpen(false)}
          itemCount={cartCount}
          total={subtotal}
        />
      )}
    </div>
  );
}

function QuoteModal({ onClose, itemCount, total }: { onClose: () => void; itemCount: number; total: number }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="quote-title">
      <button type="button" className="modal-backdrop" aria-label="Close quote request" onClick={onClose} />
      <div className="modal-card">
        <button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Close">
          <CloseIcon />
        </button>
        {submitted ? (
          <div className="quote-success">
            <span className="success-mark">
              <CheckIcon />
            </span>
            <h2 id="quote-title">Quote request recorded</h2>
            <p>
              This is a demonstration only. In a production implementation, a Waters representative
              would receive the {itemCount} selected part{itemCount === 1 ? "" : "s"} and respond with
              local pricing and availability.
            </p>
            <button type="button" className="button button-primary" onClick={onClose}>
              Return to parts list
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <span className="eyebrow">Request a quote</span>
            <h2 id="quote-title">Send this parts list to a specialist</h2>
            <p className="modal-lead">
              {itemCount} part{itemCount === 1 ? "" : "s"} · indicative total {formatPrice(total)}.
              This form is a local simulation and does not transmit data.
            </p>
            <div className="form-grid">
              <label>
                Full name
                <input required name="name" placeholder="Alex Morgan" autoComplete="name" />
              </label>
              <label>
                Work email
                <input required type="email" name="email" placeholder="alex@lab.example" autoComplete="email" />
              </label>
              <label className="span-2">
                Laboratory / organisation
                <input name="organisation" placeholder="Analytical development laboratory" />
              </label>
              <label className="span-2">
                Notes for the specialist
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Instrument serial number, required delivery date, or service context…"
                />
              </label>
            </div>
            <button type="submit" className="button button-primary button-block">
              Submit demonstration request <ArrowRightIcon />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
