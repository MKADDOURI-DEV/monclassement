import test from "node:test";
import assert from "node:assert/strict";
import { getContent } from "@/content";
import { LANGS, PAGE_PATHS, SERVICE_SLUGS, hasService, pageUrl, serviceUrl } from "@/lib/i18n";

test("39 public URLs: 7 pages and 6 services in 3 languages, all distinct", () => {
  // The blog is a French-only section (one URL shared by every language): not counted here.
  const urls = LANGS.flatMap(({ code }) => [
    ...Object.keys(PAGE_PATHS).filter((key) => key !== "blog").map((key) => pageUrl(code, key)),
    ...Object.keys(SERVICE_SLUGS.fr).map((slug) => serviceUrl(code, slug)),
  ]);
  assert.equal(new Set(urls).size, 39);
});

test("unknown services are rejected, known ones accepted in every language", () => {
  assert.equal(hasService("fr", "visite-mystere"), true);
  assert.equal(hasService("en", "mystery-visit"), true);
  assert.equal(hasService("ar", "ziyara-sirriya"), true);
  assert.equal(hasService("fr", "inexistant"), false);
  assert.equal(hasService("en", "constructor"), false);
});

test("the three languages expose the same WhatsApp and booking keys", () => {
  const shape = (lang) => {
    const c = getContent(lang);
    return JSON.stringify([Object.keys(c.ui.form), Object.keys(c.contact.whatsappMessage), Object.keys(c.booking.slots), Object.keys(c.booking.review), Object.keys(c.booking.sent), Object.keys(c.booking.form)]);
  };
  assert.equal(shape("fr"), shape("en"));
  assert.equal(shape("fr"), shape("ar"));
});

test("no text still claims that a request is recorded by the site", () => {
  for (const lang of ["fr", "en", "ar"]) {
    const c = getContent(lang);
    const texts = JSON.stringify([c.ui.form, c.booking]);
    assert.ok(!/bien été enregistrée|has been saved|تم تسجيل طلبكم/.test(texts), lang);
  }
});
