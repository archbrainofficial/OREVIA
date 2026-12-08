import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, LoaderCircle, Mail, MapPin, Clock } from "lucide-react";
import { submitInquiry } from "@/lib/server-fns";
import Reveal from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ORÉVIA" },
      {
        name: "description",
        content: "Questions about an order, delivery, refills or your skin? Write to the Orévia studio in Lagos.",
      },
    ],
  }),
  component: ContactPage,
});

const TOPICS = ["An order", "Delivery & returns", "Refills", "Wholesale", "Something else"];

const FAQ = [
  {
    q: "How long does delivery take?",
    a: "Lagos orders arrive within 48 hours. Nationwide delivery takes three to five working days. Delivery is free on orders over ₦50,000, otherwise ₦3,000.",
  },
  {
    q: "Can I return a piece?",
    a: "Unopened pieces can be returned within fourteen days of delivery for a full refund. Opened skincare cannot be resold, so we cannot accept it back unless the formula is faulty.",
  },
  {
    q: "How do refills work?",
    a: "Keep the glass bottle. Order the refill pouch, rinse the empty bottle, let it dry and pour. Two pouches fill one bottle, and the refill costs ten percent less.",
  },
  {
    q: "How do I pay?",
    a: "You can pay on delivery in Lagos, or by bank transfer for nationwide orders. We confirm every order by email and phone before dispatch, and send account details with the confirmation.",
  },
];

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await submitInquiry({ data: form });
      setStatus("done");
      setForm({ name: "", email: "", topic: TOPICS[0], message: "" });
    } catch {
      setStatus("idle");
      setError("That did not send. Please check the fields and try again.");
    }
  };

  return (
    <div>
      <section className="border-b border-clay/10 bg-quartz/40 px-6 pb-16 pt-20 lg:px-10 lg:pb-20 lg:pt-28">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 max-w-2xl font-heading text-5xl leading-[0.98] text-clay lg:text-7xl">
            Write to the
            <span className="italic text-cocoa"> studio.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-clay/60">
            A real person reads every message, usually within one working day. For order questions, include your
            reference number.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-10 lg:py-24">
        <Reveal>
          <form onSubmit={submit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[9px] uppercase tracking-[0.24em] text-clay/50">Your name</span>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Adaeze Okonkwo"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[9px] uppercase tracking-[0.24em] text-clay/50">Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@email.com"
                  className={inputClass}
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-[9px] uppercase tracking-[0.24em] text-clay/50">What is it about</span>
              <select value={form.topic} onChange={update("topic")} className={inputClass}>
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-[9px] uppercase tracking-[0.24em] text-clay/50">Message</span>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={update("message")}
                placeholder="Tell us what you need."
                className={inputClass}
              />
            </label>

            {error && <p className="text-xs text-destructive">{error}</p>}

            <button
              type="submit"
              disabled={status === "loading"}
              className="flex w-full items-center justify-center gap-3 bg-clay py-4 text-[10px] uppercase tracking-[0.28em] text-pearl transition-colors hover:bg-clay/90 disabled:opacity-60 sm:w-auto sm:px-12"
            >
              {status === "loading" && <LoaderCircle className="h-4 w-4 animate-spin" />}
              {status === "done" ? (
                <>
                  <Check className="h-4 w-4" />
                  Message sent
                </>
              ) : (
                "Send message"
              )}
            </button>

            {status === "done" && (
              <p className="text-xs text-clay/60">
                Thank you. We have it, and you will hear back within one working day.
              </p>
            )}
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-8 border-t border-clay/10 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <div className="flex gap-4">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-clay/50" strokeWidth={1.3} />
              <div>
                <p className="eyebrow">Email</p>
                <a
                  href="mailto:hello@orevia.com"
                  className="mt-2 block text-sm text-clay transition-colors hover:text-sand"
                >
                  hello@orevia.com
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-clay/50" strokeWidth={1.3} />
              <div>
                <p className="eyebrow">Studio</p>
                <p className="mt-2 text-sm leading-relaxed text-clay">
                  Studio 4, Admiralty Way
                  <br />
                  Lekki Phase 1, Lagos
                  <br />
                  Nigeria
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-clay/50" strokeWidth={1.3} />
              <div>
                <p className="eyebrow">Hours</p>
                <p className="mt-2 text-sm leading-relaxed text-clay">
                  Monday to Friday, 9–17 WAT
                  <br />
                  Saturday, 10–14 WAT
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <section className="border-t border-clay/10 bg-quartz/30">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
          <Reveal>
            <p className="eyebrow">Before you write</p>
            <h2 className="mt-4 font-heading text-3xl text-clay lg:text-4xl">The usual questions</h2>
          </Reveal>
          <div className="mt-10 divide-y divide-clay/10 border-t border-clay/10">
            {FAQ.map((item, index) => (
              <Reveal key={item.q} delay={index * 0.05}>
                <details className="group py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 text-sm text-clay marker:content-none">
                    <span className="font-heading text-xl">{item.q}</span>
                    <span className="text-clay/40 transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-clay/65">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const inputClass =
  "w-full border border-clay/20 bg-transparent px-4 py-3 text-sm text-clay outline-none transition-colors placeholder:text-clay/30 focus:border-clay";