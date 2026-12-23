import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import unsplashLoader from "../src/lib/unsplash-loader.ts";

const out = path.join(import.meta.dirname, "..", "out");
const base = process.env.BASE_PATH || "";

assert.ok(existsSync(out), "Run `npm run build` first");

const files = readdirSync(out, { recursive: true, encoding: "utf8" }).map((file) => file.replaceAll("\\", "/"));
const pages = files.filter((file) => file.endsWith(".html"));

test("all six pages and the 404 page are built", () => {
  for (const page of ["", "about/", "services/", "doctors/", "appointments/", "contact/"]) {
    assert.ok(files.includes(`${page}index.html`), page);
  }
  assert.ok(files.includes("404.html"));
});

test("local links and assets exist, with the same letter case", () => {
  for (const file of [...pages, ...files.filter((name) => name.endsWith(".css"))]) {
    const text = readFileSync(path.join(out, file), "utf8");
    for (const [, attribute, css] of text.matchAll(/(?:href|src)="(\/[^"]*)"|url\(["']?(\/[^"')]+)/g)) {
      const url = attribute ?? css;
      assert.ok(url.startsWith(`${base}/`), `${file}: ${url} is outside ${base}/`);
      const target = decodeURI(url.slice(base.length + 1).split(/[?#]/)[0]);
      assert.ok(files.includes(target.endsWith("/") || !target ? `${target}index.html` : target), `${file}: ${url}`);
    }
  }
});

test("every page says the clinic is fictional and has no call or email links", () => {
  for (const page of pages) {
    const html = readFileSync(path.join(out, page), "utf8");
    assert.match(html, /CarePlus is a fictional clinic: its doctor, reviews, numbers and contact/, page);
    assert.doesNotMatch(html, /href="(tel|mailto):/, page);
  }
});

test("photos are requested at the size the page needs", () => {
  assert.equal(
    unsplashLoader({ src: "photo-1", width: 640 }),
    "https://images.unsplash.com/photo-1?auto=format&fit=crop&q=75&w=640"
  );
});
