import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("required public assets exist", () => {
  assert.equal(
    fs.existsSync(path.join(root, "public/cv/Nikshad-Resume-v2.pdf")),
    true,
    "Resume PDF must exist in public/cv/"
  );

  const certDir = path.join(root, "public/certificates");
  const certs = fs.readdirSync(certDir).filter((f) => f.endsWith(".png"));
  assert.ok(certs.length >= 8, "Expected at least 8 certificate PNGs");
});

test("SEO and error-boundary App Router files exist", () => {
  const requiredFiles = [
    "src/app/sitemap.ts",
    "src/app/robots.ts",
    "src/app/icon.tsx",
    "src/app/opengraph-image.tsx",
    "src/app/not-found.tsx",
    "src/app/error.tsx",
  ];

  for (const relPath of requiredFiles) {
    assert.equal(
      fs.existsSync(path.join(root, relPath)),
      true,
      `Missing required file: ${relPath}`
    );
  }
});

test("case study slugs in projects.ts are unique", () => {
  const src = fs.readFileSync(path.join(root, "src/data/projects.ts"), "utf8");
  const slugs = [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(slugs.length >= 9, "Expected at least 9 case studies");
  assert.equal(
    new Set(slugs).size,
    slugs.length,
    "Duplicate case study slugs found"
  );
});

test("all referenced project diagram assets exist in public/", () => {
  const src = fs.readFileSync(path.join(root, "src/data/projects.ts"), "utf8");
  const paths = [...src.matchAll(/src:\s*"(\/projects\/[^"]+)"/g)].map(
    (m) => m[1]
  );
  assert.ok(paths.length >= 4, "Expected at least 4 diagram paths");
  for (const p of paths) {
    assert.equal(
      fs.existsSync(path.join(root, "public", p)),
      true,
      `Missing diagram asset: public${p}`
    );
  }
});
