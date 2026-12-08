"use client";

import { useEffect, useRef, useState } from "react";
import { FREE_SHIP, useCart } from "./cart";
import { flavourById, money } from "./content";

// The cart, sliding in from the right as on any shop: the packs, a stepper for each, a meter for
// free shipping, and checkout. Checkout prints an honest receipt: nothing ships and nothing is
// charged, because Fizzerama! is made up. Escape closes the cart (and only the cart: the room's
// own Escape, back to the portfolio, waits until it's shut).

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
  const toGo = FREE_SHIP - subtotal;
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
      className="pp-drawer"
      aria-labelledby="pp-drawer-h"
      onClose={() => cart.setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="pp-drawer-in">
        <header className="pp-drawer-head">
          <h2 id="pp-drawer-h">{order !== null ? "Thank you!" : `Your cart (${count})`}</h2>
          <button type="button" className="pp-drawer-x" onClick={close}>
            Close
          </button>
        </header>

        {order !== null ? (
          <div className="pp-drawer-done">
            <p className="pp-drawer-order">Order no. FZ-{String(order).padStart(4, "0")}</p>
            <p>
              Fizzerama! isn&apos;t a real drink, so nothing ships and nothing was charged. Thanks for playing shop.
            </p>
            <button type="button" className="pp-add pp-add-wide" onClick={close}>
              Back to the shop
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="pp-drawer-done">
            <p>Your cart is empty. The Variety Six is a good place to start.</p>
            <button type="button" className="pp-add pp-add-wide" onClick={close}>
              Keep shopping
            </button>
          </div>
        ) : (
          <>
            <div className="pp-ship">
              <p>{toGo > 0 ? `You're ${money(toGo)} away from free shipping.` : "You've got free shipping!"}</p>
              <span className="pp-ship-bar" aria-hidden>
                <span style={{ width: `${Math.min(100, (subtotal / FREE_SHIP) * 100)}%` }} />
              </span>
            </div>
            <ul className="pp-lines">
              {lines.map((l) => (
                <li key={l.key} className="pp-line">
                  <span className="pp-line-lid" aria-hidden>
                    {l.cans.map((id, i) => (
                      <i key={i} style={{ background: flavourById(id).combo[0] }} />
                    ))}
                  </span>
                  <span className="pp-line-name">
                    {l.name}
                    <small>{l.plan ?? "6 × 12 fl oz cans"}</small>
                  </span>
                  <span className="pp-line-qty">
                    <button type="button" onClick={() => cart.setQty(l.key, l.qty - 1)} aria-label={`One less ${l.name}`}>
                      −
                    </button>
                    <output aria-label={`${l.name} in cart`}>{l.qty}</output>
                    <button type="button" onClick={() => cart.setQty(l.key, l.qty + 1)} aria-label={`One more ${l.name}`}>
                      +
                    </button>
                  </span>
                  <span className="pp-line-price">{money(l.each * l.qty)}</span>
                </li>
              ))}
            </ul>
            <footer className="pp-drawer-foot">
              <p className="pp-drawer-sub">
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </p>
              <p className="pp-drawer-fine">Made-up brand, made-up money: nothing is charged.</p>
              <button type="button" className="pp-add pp-add-wide pp-add-big" onClick={() => setOrder(Math.floor(Math.random() * 9000) + 1000)}>
                Check out · {money(subtotal + (toGo > 0 ? 599 : 0))}
              </button>
              {toGo > 0 && <p className="pp-drawer-fine">Includes $5.99 shipping.</p>}
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
