import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { subscribeToJournal } from "@/lib/server-fns";

export default function Newsletter({ variant = "panel" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setState("loading");
    setError("");
    try {
      await subscribeToJournal({ data: { email: email.trim() } });
      setState("done");
      setEmail("");
    } catch {
      setState("idle");
      setError("That did not go through. Please try again.");
    }
  };

  const form = (
    <form onSubmit={submit} className="w-full">
      <div
        className={
          variant === "panel"
            ? "flex items-center gap-3 border-b border-pearl/30 pb-3"
            : "flex items-center gap-3 border-b border-clay/25 pb-2"
        }
      >
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          className={
            variant === "panel"
              ? "w-full bg-transparent text-sm text-pearl outline-none placeholder:text-pearl/50"
              : "w-full bg-transparent text-sm text-clay outline-none placeholder:text-clay/40"
          }
        />
        <button
          type="submit"
          disabled={state === "loading"}
          aria-label="Subscribe"
          className={
            variant === "panel"
              ? "shrink-0 text-pearl transition hover:text-sand disabled:opacity-50"
              : "shrink-0 text-clay transition hover:text-sand disabled:opacity-50"
          }
        >
          {state === "done" ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
      <p
        className={
          variant === "panel"
            ? "mt-3 h-4 text-[10px] uppercase tracking-[0.2em] text-pearl/60"
            : "mt-2 h-4 text-[10px] uppercase tracking-[0.2em] text-clay/50"
        }
      >
        {state === "done" ? "You are on the list." : error}
      </p>
    </form>
  );

  if (variant === "inline") return form;

  return (
    <section className="bg-clay px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-[10px] uppercase tracking-[0.34em] text-pearl/50">The letter</p>
          <h2 className="mt-5 font-heading text-4xl leading-[1.05] text-pearl lg:text-6xl">
            Slow notes on skin,
            <br />
            <span className="italic text-sand">once a month.</span>
          </h2>
        </div>
        <div className="md:pb-2">
          <p className="mb-6 max-w-sm text-sm leading-relaxed text-pearl/60">
            Rituals, ingredient notes and first access to new batches. No noise, and you can leave any time.
          </p>
          {form}
        </div>
      </div>
    </section>
  );
}