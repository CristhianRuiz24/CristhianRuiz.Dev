import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function extractIds(html) {
  const ids = new Set();
  const idRegex = /id=["']([^"']+)["']/g;
  let match;
  while ((match = idRegex.exec(html)) !== null) {
    ids.add(match[1]);
  }
  return ids;
}

function extractHrefs(html) {
  const hrefs = [];
  const hrefRegex = /href=["']([^"']+)["']/g;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    hrefs.push(match[1]);
  }
  return hrefs;
}

function extractAnchorHrefs(html) {
  const hrefs = [];
  const anchorRegex = /<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi;
  let match;
  while ((match = anchorRegex.exec(html)) !== null) {
    hrefs.push(match[1]);
  }
  return hrefs;
}

describe('Navigation & Link Integrity Suite', () => {
  const indexPath = path.join(rootDir, 'index.html');
  const indexHtml = fs.readFileSync(indexPath, 'utf8');
  const indexIds = extractIds(indexHtml);
  const indexHrefs = extractHrefs(indexHtml);

  const privacyPath = path.join(rootDir, 'aviso-de-privacidad.html');
  const privacyHtml = fs.readFileSync(privacyPath, 'utf8');
  const privacyHrefs = extractHrefs(privacyHtml);

  const compPath = path.join(rootDir, 'comparativa-doctoralia.html');
  const compHtml = fs.readFileSync(compPath, 'utf8');
  const compHrefs = extractHrefs(compHtml);

  const notFoundPath = path.join(rootDir, '404.html');
  const notFoundHtml = fs.readFileSync(notFoundPath, 'utf8');
  const notFoundHrefs = extractHrefs(notFoundHtml);

  test('All internal anchor links in index.html must point to existing IDs', () => {
    const internalAnchors = indexHrefs.filter(h => h.startsWith('#') && h.length > 1);

    for (const anchor of internalAnchors) {
      const targetId = anchor.substring(1);
      assert.ok(
        indexIds.has(targetId),
        `Broken link detected in index.html: href="${anchor}" but id="${targetId}" does not exist in the DOM.`
      );
    }
  });

  test('All cross-links to home anchors (/#id) from secondary pages must point to existing IDs in index.html', () => {
    const secondaryPages = [
      { name: 'aviso-de-privacidad.html', hrefs: privacyHrefs },
      { name: 'comparativa-doctoralia.html', hrefs: compHrefs },
      { name: '404.html', hrefs: notFoundHrefs }
    ];

    for (const { name, hrefs } of secondaryPages) {
      const crossAnchors = hrefs.filter(h => h.startsWith('/#') || h.startsWith('index.html#'));
      for (const anchor of crossAnchors) {
        const targetId = anchor.split('#')[1];
        assert.ok(
          indexIds.has(targetId),
          `Broken cross-link in ${name}: href="${anchor}" points to missing id="${targetId}" in index.html.`
        );
      }
    }
  });

  test('Internal <a> navigation links must use clean URLs without .html extension (avoiding HTTP 308)', () => {
    const htmlPages = [
      { name: 'index.html', html: indexHtml },
      { name: 'aviso-de-privacidad.html', html: privacyHtml },
      { name: 'comparativa-doctoralia.html', html: compHtml },
      { name: '404.html', html: notFoundHtml }
    ];

    for (const { name, html } of htmlPages) {
      const anchorHrefs = extractAnchorHrefs(html);
      for (const href of anchorHrefs) {
        if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
          continue;
        }
        const pathOnly = href.split('#')[0].split('?')[0];
        assert.ok(
          !pathOnly.endsWith('.html'),
          `Internal link with .html extension found in ${name}: "${href}". Use clean routes instead.`
        );
      }
    }
  });

  test('Local file targets referenced in hrefs (clean routes & assets) must physically exist in repo', () => {
    const allHrefs = [...indexHrefs, ...privacyHrefs, ...compHrefs, ...notFoundHrefs];
    const localFiles = allHrefs.filter(h => !h.startsWith('http') && !h.startsWith('#') && !h.startsWith('mailto:') && !h.startsWith('tel:'));

    for (const fileHref of localFiles) {
      const cleanPath = fileHref.split('#')[0].split('?')[0];
      if (!cleanPath || cleanPath === '/') {
        assert.ok(fs.existsSync(path.join(rootDir, 'index.html')));
        continue;
      }

      const relPath = cleanPath.startsWith('/') ? cleanPath.slice(1) : cleanPath;
      const directPath = path.join(rootDir, relPath);
      const htmlResolvedPath = path.join(rootDir, `${relPath}.html`);
      assert.ok(
        fs.existsSync(directPath) || fs.existsSync(htmlResolvedPath),
        `Missing target file referenced in HTML: "${cleanPath}" does not resolve to ${directPath} or ${htmlResolvedPath}`
      );
    }
  });

  test('All script tags importing theme-manager.js must declare type="module"', () => {
    const htmlFiles = [
      { name: 'index.html', html: indexHtml },
      { name: 'aviso-de-privacidad.html', html: privacyHtml },
      { name: 'comparativa-doctoralia.html', html: compHtml },
      { name: '404.html', html: notFoundHtml }
    ];

    const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

    for (const { name, html } of htmlFiles) {
      let match;
      while ((match = scriptRegex.exec(html)) !== null) {
        const attributes = match[1];
        if (attributes.includes('theme-manager.js')) {
          assert.match(
            attributes,
            /\btype=["']module["']/,
            `In ${name}, theme-manager.js must be loaded with type="module" to prevent syntax errors with export statements.`
          );
        }
      }
    }
  });

  test('Local script files referenced in script tags must physically exist in repo', () => {
    const htmlFiles = [
      { name: 'index.html', html: indexHtml },
      { name: 'aviso-de-privacidad.html', html: privacyHtml },
      { name: 'comparativa-doctoralia.html', html: compHtml },
      { name: '404.html', html: notFoundHtml }
    ];

    const srcRegex = /<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;

    for (const { name, html } of htmlFiles) {
      let match;
      while ((match = srcRegex.exec(html)) !== null) {
        const src = match[1];
        if (!src.startsWith('http') && !src.startsWith('//')) {
          const cleanPath = src.split('?')[0];
          const relPath = cleanPath.startsWith('/') ? cleanPath.slice(1) : cleanPath;
          const filePath = path.join(rootDir, relPath);
          assert.ok(
            fs.existsSync(filePath),
            `Missing script file referenced in ${name}: "${cleanPath}" does not exist at ${filePath}`
          );
        }
      }
    }
  });

  test('Social links in footer must point to official Facebook and Instagram channels and exclude LinkedIn', () => {
    const htmlFiles = [
      { name: 'index.html', html: indexHtml },
      { name: 'aviso-de-privacidad.html', html: privacyHtml },
      { name: 'comparativa-doctoralia.html', html: compHtml },
      { name: '404.html', html: notFoundHtml }
    ];

    for (const { name, html } of htmlFiles) {
      assert.ok(
        !html.includes('linkedin.com'),
        `Residual LinkedIn link found in ${name}. LinkedIn must be excluded per brand guidelines.`
      );
      assert.ok(
        html.includes('https://www.facebook.com/people/CrisDev/61594210641667/'),
        `Missing or outdated Facebook official link in ${name}.`
      );
      assert.ok(
        html.includes('https://www.instagram.com/_cris_dev_/'),
        `Missing official Instagram link in ${name}.`
      );
    }
  });

  test('Asset ownership and managed clinical software copy integrity', () => {
    const llmsContent = fs.readFileSync(path.join(rootDir, 'llms.txt'), 'utf8');
    const publicFiles = [
      { name: 'index.html', content: indexHtml },
      { name: 'comparativa-doctoralia.html', content: compHtml },
      { name: 'llms.txt', content: llmsContent }
    ];

    for (const { name, content } of publicFiles) {
      assert.ok(
        !content.includes('tu panel te pertenecen'),
        `Ambiguous ownership claim found in ${name}: "tu panel te pertenecen". Panel is managed cloud software.`
      );
      assert.ok(
        !content.includes('software clínico son tuyos'),
        `Ambiguous ownership claim found in ${name}: "software clínico son tuyos". Panel is managed cloud software.`
      );
    }

    assert.ok(
      indexHtml.includes('Soberanía de datos y web propia:'),
      'Missing "Soberanía de datos y web propia:" in index.html comparison section.'
    );
    assert.ok(
      compHtml.includes('Soberanía de datos y web propia:'),
      'Missing "Soberanía de datos y web propia:" in comparativa-doctoralia.html comparison section.'
    );
    assert.ok(
      indexHtml.includes('¿De quién es la propiedad de mi página web y de los expedientes de mis pacientes?'),
      'Missing ownership FAQ item in index.html.'
    );
    assert.ok(
      compHtml.includes('¿De quién es la propiedad de mi página web y de los expedientes de mis pacientes?'),
      'Missing ownership FAQ item in comparativa-doctoralia.html.'
    );
  });

  test('Operational trust, backups, export and cloud continuity copy integrity', () => {
    const publicFiles = [
      { name: 'index.html', content: indexHtml },
      { name: 'comparativa-doctoralia.html', content: compHtml }
    ];

    for (const { name, content } of publicFiles) {
      assert.ok(
        !content.includes('factura fiscal (CFDI)'),
        `Premature public CFDI invoicing claim found in ${name}. CFDI must not be publicly advertised until automated.`
      );
      assert.ok(
        content.includes('¿Cómo protegen mi información y cómo puedo exportar los expedientes de mis pacientes?'),
        `Missing backups and data export FAQ item in ${name}.`
      );
      assert.ok(
        !content.includes('99.9% de uptime'),
        `Unsubstantiated corporate SLA claim "99.9% de uptime" found in ${name}.`
      );
      assert.ok(
        !content.includes('secreto profesional garantizado'),
        `Legally risky absolute guarantee "secreto profesional garantizado" found in ${name}.`
      );
    }

    assert.ok(
      indexHtml.includes('¿Qué sucede si un día no estás disponible de inmediato o hay un imprevisto?'),
      'Missing continuity & support FAQ item in index.html.'
    );

    const llmsContent = fs.readFileSync(path.join(rootDir, 'llms.txt'), 'utf8');
    assert.ok(
      !llmsContent.includes('facturación fiscal formal con CFDI'),
      'Premature public CFDI invoicing claim found in llms.txt.'
    );
    assert.ok(
      llmsContent.includes('exportables en formato estándar (CSV u hoja de cálculo)'),
      'Missing standard export info in llms.txt.'
    );
  });

  test('Feature 024: Triad Commercial Suite Integrity (Paquete 01, 02 y 03)', () => {
    assert.ok(indexHtml.includes('Paquete 01 · Solo Página Web'), 'Missing Paquete 01 badge in index.html');
    assert.ok(indexHtml.includes('Paquete 02 · Solo Software Clínico'), 'Missing Paquete 02 badge in index.html');
    assert.ok(indexHtml.includes('Paquete 03 · Web + Plataforma'), 'Missing Paquete 03 badge in index.html');
    assert.ok(indexHtml.includes('1,900'), 'Missing $1,900 MXN pricing for Paquete 02 in index.html');
    assert.ok(indexHtml.includes('$950 MXN anticipo'), 'Missing $950 MXN 50/50 breakdown in index.html');
    assert.ok(
      indexHtml.includes('¿Puedo contratar únicamente la plataforma clínica si ya tengo mi propia página web o uso redes sociales?'),
      'Missing standalone platform FAQ in index.html'
    );

    assert.ok(indexHtml.includes('data-package="pkg1"'), 'Missing pkg1 button in savings calculator');
    assert.ok(indexHtml.includes('data-package="pkg2"'), 'Missing pkg2 button in savings calculator');
    assert.ok(indexHtml.includes('Paquete 02 (Solo Plataforma)'), 'Missing Paquete 02 label in savings calculator');
    assert.ok(indexHtml.includes('data-package="pkg3"'), 'Missing pkg3 button in savings calculator');
    assert.ok(indexHtml.includes('Paquete 03 (Web + Plataforma)'), 'Missing Paquete 03 label in savings calculator');

    assert.ok(
      compHtml.includes('Plataforma Clínica (Paquete 02) ($1,900 MXN de puesta en marcha + $499 MXN/mes)'),
      'Missing Paquete 02 reference in comparativa-doctoralia.html'
    );
    assert.ok(
      compHtml.includes('¿Puedo contratar solo el software de agenda y expedientes sin crear una página web nueva?'),
      'Missing standalone software FAQ in comparativa-doctoralia.html'
    );

    const llmsContent = fs.readFileSync(path.join(rootDir, 'llms.txt'), 'utf8');
    assert.ok(llmsContent.includes('### Paquete 02: Plataforma Clínica (Solo Software de Gestión)'));
    assert.ok(llmsContent.includes('### Paquete 03: Consultorio Inteligente (Web + Plataforma Clínica)'));
    assert.ok(llmsContent.includes('$1,900 MXN'));
  });

  test('Spec 025: Single WhatsApp FAB, 404.html, and AIO llms-full.txt Integrity', () => {
    assert.ok(
      !indexHtml.includes('class="floating-whatsapp"'),
      'Duplicate .floating-whatsapp button must not exist in index.html'
    );
    assert.ok(
      indexHtml.includes('class="fab-whatsapp"'),
      'Canonical .fab-whatsapp button must exist in index.html'
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, '404.html')),
      '404.html must exist to avoid Cloudflare Pages Soft-404'
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, '_redirects')),
      '_redirects must exist in root'
    );

    const llmsFullPath = path.join(rootDir, 'llms-full.txt');
    assert.ok(fs.existsSync(llmsFullPath), 'llms-full.txt must exist in root');
    const llmsFull = fs.readFileSync(llmsFullPath, 'utf8');
    assert.ok(llmsFull.includes('$20,870 MXN'), 'llms-full.txt must document 3-year total $20,870 MXN');

    const llmsContent = fs.readFileSync(path.join(rootDir, 'llms.txt'), 'utf8');
    assert.ok(
      llmsContent.includes('https://cristhianruiz.dev/comparativa-doctoralia'),
      'llms.txt must link to /comparativa-doctoralia'
    );
    assert.ok(
      llmsContent.includes('https://cristhianruiz.dev/llms-full.txt'),
      'llms.txt must link to /llms-full.txt'
    );
    assert.ok(
      !llmsContent.includes('aviso-de-privacidad.html'),
      'llms.txt must use clean URL /aviso-de-privacidad without .html'
    );
  });
});
