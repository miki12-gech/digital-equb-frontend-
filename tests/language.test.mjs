import test from "node:test";
import assert from "node:assert/strict";

// Run against a local production build with node --test tests/language.test.mjs
const base = "http://127.0.0.1:" + (process.env.PORT || "3000");

async function page(path, language) {
  const response = await fetch(base + path, {
    headers: language ? { cookie: "equb-language=" + language } : {},
  });
  assert.equal(response.status, 200);
  return (await response.text()).split("<script>self.__next_f")[0];
}

test("Amharic is the default and unsupported preferences fall back to it", async () => {
  for (const preference of [undefined, "invalid"]) {
    const html = await page("/", preference);
    assert.match(html, /<html lang="am"/);
    assert.match(html, /እቁብ ይፍጠሩ/);
    assert.doesNotMatch(html, /Create Next App|የወደፊቱ|10,000\+|href="#"/);
  }
});

test("English applies to the server-rendered homepage and account forms", async () => {
  const html = await page("/", "en");
  assert.match(html, /<html lang="en"/);
  assert.match(html, /DigitalEqub \| Savings groups/);
  assert.match(html, /What is an equb/);
  for (const path of ["/register", "/login"]) {
    const form = await page(path, "en");
    assert.match(form, /<form[^>]+method="post"/);
    assert.match(form, /Password/);
    assert.match(form, path === "/register" ? /new-password/ : /current-password/);
  }
});
