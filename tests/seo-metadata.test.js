import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function extractMeta(html) {
  const titleMatch = html.match(/<title>(.*?)<\/title>/);
  const metaMatch = html.match(/<meta\s+name=["']description["']\s+content=["'](.*?)["']/);
  return {
    title: titleMatch ? titleMatch[1].trim() : '',
    description: metaMatch ? metaMatch[1].trim() : ''
  };
}

function extractSchemaFaqQuestions(html) {
  const jsonMatch = html.match(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/);
  assert.ok(jsonMatch, 'JSON-LD script block must exist');
  const parsed = JSON.parse(jsonMatch[1]);
  const graph = parsed['@graph'] || [parsed];
  const faqNode = graph.find(item => item['@type'] === 'FAQPage');
  assert.ok(faqNode && Array.isArray(faqNode.mainEntity), 'FAQPage node must exist in JSON-LD');
  return faqNode.mainEntity.map(q => q.name.trim());
}

function extractDomFaqQuestions(html) {
  const regex = /<details\s+class="faq-item"[\s\S]*?<summary\s+class="faq-question">([\s\S]*?)<\/summary>/g;
  const questions = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    const cleanText = match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    questions.push(cleanText);
  }
  return questions;
}

describe('SEO, GEO, AEO & Accessibility Metadata Compliance Suite', () => {
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const indexMeta = extractMeta(indexHtml);

  const privacyHtml = fs.readFileSync(path.join(rootDir, 'aviso-de-privacidad.html'), 'utf8');
  const privacyMeta = extractMeta(privacyHtml);

  const compHtml = fs.readFileSync(path.join(rootDir, 'comparativa-doctoralia.html'), 'utf8');
  const compMeta = extractMeta(compHtml);

  const notFoundHtml = fs.readFileSync(path.join(rootDir, '404.html'), 'utf8');

  test('index.html <title> must be non-empty and under 65 characters', () => {
    assert.ok(indexMeta.title.length > 0 && indexMeta.title.length <= 65);
  });

  test('index.html <meta name="description"> must be between 120 and 160 characters', () => {
    assert.ok(indexMeta.description.length >= 120 && indexMeta.description.length <= 160);
  });

  test('aviso-de-privacidad.html <title> must be under 65 characters', () => {
    assert.ok(privacyMeta.title.length > 0 && privacyMeta.title.length <= 65);
  });

  test('aviso-de-privacidad.html <meta name="description"> must be between 120 and 160 characters', () => {
    assert.ok(privacyMeta.description.length >= 120 && privacyMeta.description.length <= 160);
  });

  test('comparativa-doctoralia.html <title> must be non-empty and under 65 characters', () => {
    assert.ok(compMeta.title.length > 0 && compMeta.title.length <= 65);
  });

  test('comparativa-doctoralia.html <meta name="description"> must be between 120 and 160 characters', () => {
    assert.ok(compMeta.description.length >= 120 && compMeta.description.length <= 160);
  });

  test('All indexable pages must include GEO quartet, og:locale, name="twitter:card", and <main id="main-content">', () => {
    const pages = [
      { name: 'index.html', html: indexHtml },
      { name: 'comparativa-doctoralia.html', html: compHtml },
      { name: 'aviso-de-privacidad.html', html: privacyHtml }
    ];

    for (const { name, html } of pages) {
      assert.match(html, /<meta\s+name="geo\.region"\s+content="MX-NLE">/, `Missing geo.region in ${name}`);
      assert.match(html, /<meta\s+name="geo\.placename"/, `Missing geo.placename in ${name}`);
      assert.match(html, /<meta\s+name="geo\.position"/, `Missing geo.position in ${name}`);
      assert.match(html, /<meta\s+name="ICBM"/, `Missing ICBM in ${name}`);
      assert.match(html, /<meta\s+property="og:locale"\s+content="es_MX">/, `Missing og:locale in ${name}`);
      assert.match(html, /<meta\s+property="og:image:alt"/, `Missing og:image:alt in ${name}`);
      assert.match(html, /<meta\s+name="twitter:card"/, `Twitter card must use name="..." in ${name}`);
      assert.ok(!/property="twitter:/.test(html), `Legacy property="twitter:*" found in ${name}`);
      assert.match(html, /<link\s+rel="alternate"\s+hreflang="es-MX"/, `Missing hreflang in ${name}`);
      assert.match(html, /<main\b[^>]*\bid="main-content"/, `Missing <main id="main-content"> in ${name}`);
    }
  });

  test('AEO 1:1 Parity: index.html FAQPage JSON-LD must match visible DOM FAQs (17/17)', () => {
    const schemaQs = extractSchemaFaqQuestions(indexHtml);
    const domQs = extractDomFaqQuestions(indexHtml);
    assert.equal(schemaQs.length, 17, 'index.html JSON-LD must have 17 FAQs');
    assert.deepEqual(domQs, schemaQs, 'index.html DOM FAQs must match FAQPage JSON-LD 1:1');
  });

  test('AEO 1:1 Parity: comparativa-doctoralia.html FAQPage JSON-LD must match visible DOM FAQs (7/7)', () => {
    const schemaQs = extractSchemaFaqQuestions(compHtml);
    const domQs = extractDomFaqQuestions(compHtml);
    assert.equal(schemaQs.length, 7, 'comparativa-doctoralia.html JSON-LD must have 7 FAQs');
    assert.deepEqual(domQs, schemaQs, 'comparativa-doctoralia.html DOM FAQs must match FAQPage JSON-LD 1:1');
  });

  test('aviso-de-privacidad.html must include valid WebPage + BreadcrumbList JSON-LD and no legacy form reference', () => {
    const jsonMatch = privacyHtml.match(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/);
    assert.ok(jsonMatch, 'aviso-de-privacidad.html must have JSON-LD');
    const parsed = JSON.parse(jsonMatch[1]);
    const types = (parsed['@graph'] || []).map(x => x['@type']);
    assert.ok(types.includes('WebPage') && types.includes('BreadcrumbList'));
    assert.ok(!privacyHtml.includes('a través del formulario de contacto'));
  });

  test('404.html must declare noindex, nofollow and <main id="main-content">', () => {
    assert.match(notFoundHtml, /<meta\s+name="robots"\s+content="noindex,\s*nofollow">/);
    assert.match(notFoundHtml, /<main\b[^>]*\bid="main-content"/);
  });
});
