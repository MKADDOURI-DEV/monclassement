import test from "node:test";
import assert from "node:assert/strict";
import { bookingMessage, contactMessage, whatsappTextHref } from "@/lib/booking";
import { getContent } from "@/content";

const values = {
  full_name: "Salma El Idrissi",
  establishment: "Riad L'Étoile & Spa",
  position: "Directrice",
  phone: "+212 600 00 00 00",
  email: "salma@example.ma",
  city: "Fès",
  subject: "Visite Mystère",
  date: "2027-03-02",
  time: "10:30",
  message: "Ligne 1\nLigne 2 : accents éàç, symboles #?&=+%",
};

const decode = (href) => decodeURIComponent(new URL(href).searchParams.get("text") ? href.split("?text=")[1] : "");

test("WhatsApp links target the official number and round-trip the text exactly", () => {
  const text = "Bonjour é # & ? = + % \n *gras* مرحبا";
  const href = whatsappTextHref(text);
  assert.ok(href.startsWith("https://wa.me/212689800017?text="));
  assert.equal(decode(href), text);
  assert.equal(new URL(href).searchParams.get("text"), text);
});

for (const lang of ["fr", "en", "ar"]) {
  test(`booking message (${lang}) holds every field in the active language`, () => {
    const t = getContent(lang).booking.whatsapp;
    const text = bookingMessage(lang, t, values);
    for (const part of [values.full_name, values.email, values.phone, values.establishment, values.subject, "10:30", values.message, t.greeting, t.footer]) {
      assert.ok(text.includes(part), `${lang}: missing ${part}`);
    }
    assert.ok(text.includes("2027"));
    assert.ok(/\*.+\*/.test(text), "WhatsApp bold markers kept");
    assert.equal(new URL(whatsappTextHref(text)).searchParams.get("text"), text);
  });

  test(`contact message (${lang}) holds name, e-mail, service and content`, () => {
    const t = getContent(lang).contact.whatsappMessage;
    const v = { name: "Karim", hotel: "", email: "karim@example.com", phone: "", service: "Formation", message: "مرحبا بكم <b>&</b>" };
    const text = contactMessage(t, v);
    for (const part of [t.greeting, "Karim", "karim@example.com", "Formation", v.message]) assert.ok(text.includes(part));
    assert.ok(text.includes("—"), "empty optional fields are shown as a dash");
    assert.equal(new URL(whatsappTextHref(text)).searchParams.get("text"), text);
  });
}

test("a 4000-character contact message still produces a valid link", () => {
  const t = getContent("ar").contact.whatsappMessage;
  const text = contactMessage(t, { name: "A", email: "a@b.co", message: "ب".repeat(4000) });
  const href = whatsappTextHref(text);
  assert.equal(new URL(href).searchParams.get("text"), text);
  assert.ok(href.length < 40000);
});
