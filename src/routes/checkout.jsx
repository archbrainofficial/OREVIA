import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, LoaderCircle, Lock } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useCart } from "@/lib/cart";
import { formatNaira, FREE_SHIPPING_FROM, SHIPPING_FEE } from "@/lib/format";
import { placeOrder } from "@/lib/server-fns";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — ORÉVIA" },
      { name: "description", content: "Complete your Orévia order. Delivery across Nigeria." },
    ],
  }),
  component: CheckoutPage,
});

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "Lagos",
  note: "",
};

const STATES = [
  "Lagos",
  "Abuja",
  "Ogun",
  "Oyo",
  "Rivers",
  "Enugu",
  "Kano",
  "Kaduna",
  "Anambra",
  "Delta",
  "Edo",
  "Other",
];

function CheckoutPage() {
  const { lines, subtotal, clear, count } = useCart();
  const [customer, setCustomer] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const update = (field) => (event) => setCustomer({ ...customer, [field]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    if (lines.length === 0) return;
    setStatus("loading");
    setError("");
    try {
      const result = await placeOrder({
        data: {
          customer,
          items: lines.map((line) => ({ id: line.id, quantity: line.quantity })),
        },
      });
      setConfirmation(result);
      clear();
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("idle");
      setError("We could not place that order. Check the details and try again.");
    }
  };

  if (status === "done" && confirmation) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center lg:py-32">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-clay text-pearl"
        >
          <Check className="h-6 w-6" />
        </motion.div>
        <p className="mt-8 eyebrow">Order received</p>
        <h1 className="mt-4 font-heading text-4xl text-clay lg:text-5xl">Thank you.</h1>
        <p className="mt-4 text-sm leading-relaxed text-clay/60">
          Your reference is <span className="font-medium text-clay">{confirmation.reference}</span>. We will confirm
          your order by email and on the phone number you gave, then arrange delivery.
        </p>

        <div className="mt-10 border border-clay/10 bg-quartz/40 p-6 text-left">
          <div className="flex items-baseline justify-between">
            <span className="eyebrow">Total due on delivery</span>
            <span className="font-heading text-2xl text-clay">{formatNaira(confirmation.total)}</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-clay/60">
            Pay on delivery in Lagos, or by bank transfer for nationwide orders. Our team sends the account details
            with your confirmation.
          </p>
        </div>

        <Link
          to="/shop"
          className="mt-10 inline-block bg-clay px-8 py-4 text-[10px] uppercase tracking-[0.26em] text-pearl"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-28 text-center">
        <p className="eyebrow">Checkout</p>
        <h1 className="mt-4 font-heading text-4xl text-clay">Your ritual is empty.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Add a piece or two and the checkout will open up.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block bg-clay px-8 py-3.5 text-[10px] uppercase tracking-[0.26em] text-pearl"
        >
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <div className="flex items-end justify-between gap-4 border-b border-clay/10 pb-6">
        <div>
          <p className="eyebrow">Checkout</p>
          <h1 className="mt-3 font-heading text-4xl leading-none text-clay lg:text-5xl">Delivery details</h1>
        </div>
        <Link
          to="/shop"
          className="hidden text-[10px] uppercase tracking-[0.22em] text-clay/60 transition-colors hover:text-clay sm:block"
        >
          Continue shopping
        </Link>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <form onSubmit={submit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name">
              <input required value={customer.name} onChange={update("name")} className={inputClass} placeholder="Adaeze Okonkwo" />
            </Field>
            <Field label="Email">
              <input required type="email" value={customer.email} onChange={update("email")} className={inputClass} placeholder="you@email.com" />
            </Field>
            <Field label="Phone">
              <input required value={customer.phone} onChange={update("phone")} className={inputClass} placeholder="0803 000 0000" />
            </Field>
            <Field label="City">
              <input required value={customer.city} onChange={update("city")} className={inputClass} placeholder="Lekki" />
            </Field>
          </div>

          <Field label="Delivery address">
            <input required value={customer.address} onChange={update("address")} className={inputClass} placeholder="14 Admiralty Way, Lekki Phase 1" />
          </Field>

          <Field label="State">
            <select value={customer.state} onChange={update("state")} className={inputClass}>
              {STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Note for the gift card (optional)">
            <textarea
              value={customer.note}
              onChange={update("note")}
              rows={3}
              className={inputClass}
              placeholder="Write a message and we will copy it by hand."
            />
          </Field>

          {error && <p className="text-xs text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={status === "loading"}
            className="flex w-full items-center justify-center gap-3 bg-clay py-4 text-[10px] uppercase tracking-[0.28em] text-pearl transition-colors hover:bg-clay/90 disabled:opacity-60"
          >
            {status === "loading" ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Placing order
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5" />
                Place order · {formatNaira(total)}
              </>
            )}
          </button>
          <p className="text-center text-[10px] tracking-[0.08em] text-clay/45">
            No payment taken online. We confirm every order before dispatch.
          </p>
        </form>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="border border-clay/10 bg-quartz/40 p-6">
            <p className="eyebrow">Your ritual</p>
            <ul className="mt-5 divide-y divide-clay/10">
              {lines.map((line) => (
                <li key={line.id} className="flex gap-4 py-4">
                  <div className="h-20 w-16 shrink-0 overflow-hidden bg-pearl">
                    <Image src={line.image} alt={line.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-heading text-lg leading-tight text-clay">{line.name}</p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-clay/50">
                        {line.size} · Qty {line.quantity}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm tabular-nums text-clay">
                      {formatNaira(line.price * line.quantity)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2 border-t border-clay/10 pt-4 text-sm">
              <div className="flex justify-between text-clay/60">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{formatNaira(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-clay/60">
                <dt>Delivery</dt>
                <dd className="tabular-nums">{shipping === 0 ? "Free" : formatNaira(shipping)}</dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-clay/10 pt-3 text-clay">
                <dt className="text-[10px] uppercase tracking-[0.22em]">Total</dt>
                <dd className="font-heading text-2xl tabular-nums">{formatNaira(total)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}

const inputClass =
  "w-full border border-clay/20 bg-transparent px-4 py-3 text-sm text-clay outline-none transition-colors placeholder:text-clay/30 focus:border-clay";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[9px] uppercase tracking-[0.24em] text-clay/50">{label}</span>
      {children}
    </label>
  );
}