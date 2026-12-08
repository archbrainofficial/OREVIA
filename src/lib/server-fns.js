import { createServerFn } from "@tanstack/react-start";
import { PRODUCTS } from "@/lib/catalog";
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from "@/lib/format";

function text(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isEmail(value) {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 160;
}

export const placeOrder = createServerFn({ method: "POST" }).handler(async ({ data, context }) => {
  const customer = data?.customer || {};
  const name = text(customer.name, 120);
  const email = text(customer.email, 160);
  const phone = text(customer.phone, 40);
  const address = text(customer.address, 300);
  const city = text(customer.city, 80);
  const state = text(customer.state, 80) || "Lagos";
  const note = text(customer.note, 600);

  if (!name || !isEmail(email) || phone.length < 5 || address.length < 3 || !city) {
    throw new Error("Please complete every delivery field.");
  }

  const rawItems = Array.isArray(data?.items) ? data.items.slice(0, 30) : [];

  const lines = rawItems
    .map((item) => {
      const product = PRODUCTS.find((entry) => entry.id === item?.id);
      const quantity = Math.min(20, Math.max(1, Math.floor(Number(item?.quantity) || 0)));
      if (!product || !quantity) return null;
      return {
        product_id: product.id,
        name: product.name,
        size: product.size,
        price: product.price,
        quantity,
      };
    })
    .filter(Boolean);

  if (lines.length === 0) {
    throw new Error("No valid pieces in this order.");
  }

  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const reference =
    "ORV-" + Math.random().toString(36).slice(2, 7).toUpperCase() + Math.floor(Math.random() * 90 + 10);

  await context.getBase44().asServiceRole.entities.Order.create({
    reference,
    customer_name: name,
    email,
    phone,
    address,
    city,
    state,
    note,
    items: lines,
    subtotal,
    shipping,
    total,
    status: "pending",
  });

  return { reference, subtotal, shipping, total };
});

export const subscribeToJournal = createServerFn({ method: "POST" }).handler(async ({ data, context }) => {
  const email = text(data?.email, 160);
  if (!isEmail(email)) {
    throw new Error("Please enter a valid email address.");
  }

  await context.getBase44().asServiceRole.entities.Subscriber.create({
    email: email.toLowerCase(),
    source: "site",
  });

  return { ok: true };
});

export const submitInquiry = createServerFn({ method: "POST" }).handler(async ({ data, context }) => {
  const name = text(data?.name, 120);
  const email = text(data?.email, 160);
  const topic = text(data?.topic, 80) || "General";
  const message = text(data?.message, 1200);

  if (!name || !isEmail(email) || message.length < 4) {
    throw new Error("Please complete the form.");
  }

  await context.getBase44().asServiceRole.entities.Inquiry.create({
    name,
    email: email.toLowerCase(),
    topic,
    message,
  });

  return { ok: true };
});