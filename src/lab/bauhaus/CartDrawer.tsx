"use client";

import { useEffect, useRef, useState } from "react";
import { DELIVERY, FREE_DELIVERY, useCart } from "./cart";
import { euro } from "./content";

// The cart slides in from the right along a straight rail and stops. Lines, steppers, a meter for
// free delivery, checkout. Checkout ends honestly: nothing is made, sent or charged. Escape closes
// the cart first; the room's own Escape (back to the portfolio) waits until it's shut.

export default function CartDrawer() {
  const cart = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  const [order, setOrder] = useState<number | null>(null);
  const open = cart?.open ?? false;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      cart?.setOpen(false);
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [open, cart]);

  if (!cart) return null;
  const { lines, subtotal, count } = cart;
  const toGo = FREE_DELIVERY - subtotal;
  const close = () => {
    cart.setOpen(false);
    if (order !== null) {
      cart.clear();
      setOrder(null);
    }
  };

  return (
    <dialog
      ref={ref}
      className="pl-drawer"
      aria-labelledby="pl-drawer-h"
      onClose={() => cart.setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="pl-drawer-in">
        <header className="pl-drawer-head">
          <h2 id="pl-drawer-h">{order !== null ? "thank you." : `your cart (${count})`}</h2>
          <button type="button" className="pl-btn pl-btn-line" onClick={close}>
            close
          </button>
        </header>

        {order !== null ? (
          <div className="pl-drawer-note">
            <p className="pl-label">order no. pl-{order}</p>
            <p>plainly isn&apos;t a real company, so nothing will be made, nothing ships and nothing was charged. Thanks for shopping.</p>
            <button type="button" className="pl-btn pl-btn-act" onClick={close}>
              back to the shop
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="pl-drawer-note">
            <p>Your cart is empty. The tube chair is a good place to start.</p>
            <button type="button" className="pl-btn pl-btn-act" onClick={close}>
              keep shopping
            </button>
          </div>
        ) : (
          <>
            <div className="pl-meter">
              <p>{toGo > 0 ? `${euro(toGo)} more for free delivery.` : "free delivery."}</p>
              <span className="pl-meter-bar" aria-hidden>
                <span style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY) * 100)}%` }} />
              </span>
            </div>
            <ul className="pl-lines">
              {lines.map((l) => (
                <li key={l.key} className="pl-line">
                  <span className="pl-line-name">
                    {l.name}
                    <small>{l.detail}</small>
                  </span>
                  <span className="pl-line-price">{euro(l.each * l.qty)}</span>
                  <span className="pl-step">
                    <button type="button" onClick={() => cart.setQty(l.key, l.qty - 1)} aria-label={`One less ${l.name}`}>
                      −
                    </button>
                    <output aria-label={`${l.name} in cart`}>{l.qty}</output>
                    <button type="button" onClick={() => cart.setQty(l.key, l.qty + 1)} aria-label={`One more ${l.name}`}>
                      +
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            <footer className="pl-drawer-foot">
              <p className="pl-drawer-sum">
                <span>subtotal</span>
                <strong>{euro(subtotal)}</strong>
              </p>
              <p className="pl-drawer-sum pl-drawer-small">
                <span>delivery</span>
                <span>{toGo > 0 ? euro(DELIVERY) : "free"}</span>
              </p>
              <button type="button" className="pl-btn pl-btn-act pl-btn-wide" onClick={() => setOrder(Math.floor(Math.random() * 90000) + 10000)}>
                check out · {euro(subtotal + (toGo > 0 ? DELIVERY : 0))}
              </button>
              <p className="pl-drawer-small">made-up company, made-up money: nothing is charged.</p>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
