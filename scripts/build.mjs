import { mkdir, copyFile, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { validateResourceDeepLinks } from './resource-links.mjs';
import { trainerNotice, trainers } from '../functions/_lib/trainers.mjs';
const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
await validateResourceDeepLinks();
await rm(output, { recursive: true, force: true });
await mkdir(new URL('assets/', output), { recursive: true });
await mkdir(new URL('grammar/', output), { recursive: true });
for (const directory of [
  'assets/resources/spanish-learning-cheat-sheet/',
  'assets/resources/essential-mexican-spanish/',
  'assets/resources/conjugation-guides/',
  'assets/resources/grammar-quick-guides/',
  'assets/resources/real-life-mexican-spanish-conversations/'
]) {
  await mkdir(new URL(directory, output), { recursive: true });
}
// Explicit public-file allowlist. Never copy data, tests, private files, or source folders.
for (const file of ['practice-exercises.html', 'grammar/a1.json', 'grammar/a2.json', 'assets/exercises.css', 'assets/exercises.js', 'grammar/ser-estar.html', 'assets/grammar.css', 'assets/grammar-lesson.js', 'assets/grammar-practice.mjs', 'assets/ser-estar-content.mjs', 'assets/ser-estar-hero.jpg', 'my-learning-space.html', 'resources.html', 'course-roadmap.html', 'assets/styles.css', 'assets/home.css', 'assets/home-hero.webp', 'assets/practice-hero.jpg', 'assets/app.js', 'assets/student-routing.mjs', 'assets/resources/spanish-learning-cheat-sheet/Spanish-Learning-Cheat-Sheet.pdf', 'assets/resources/essential-mexican-spanish/High_Frequency_Mexican_Spanish_Verbs_001-100.pdf', 'assets/resources/essential-mexican-spanish/High_Frequency_Mexican_Spanish_Verbs_101-200.pdf', 'assets/resources/essential-mexican-spanish/High_Frequency_Mexican_Spanish_Verbs_201-300.pdf', 'assets/resources/essential-mexican-spanish/Everyday_Mexican_Spanish_Words_and_Expressions_001-100.pdf', 'assets/resources/essential-mexican-spanish/Everyday_Mexican_Spanish_Words_and_Expressions_101-200.pdf', 'assets/resources/essential-mexican-spanish/Everyday_Mexican_Spanish_Words_and_Expressions_201-300.pdf', 'assets/resources/essential-mexican-spanish/Everyday_Mexican_Spanish_Words_and_Expressions_301-400.pdf', 'assets/resources/essential-mexican-spanish/Everyday_Mexican_Spanish_Words_and_Expressions_401-500.pdf', 'assets/resources/essential-mexican-spanish/Everyday_Mexican_Spanish_Words_and_Expressions_501-600.pdf', 'assets/resources/conjugation-guides/01_Present_Indicative.pdf', 'assets/resources/conjugation-guides/02_Preterite.pdf', 'assets/resources/conjugation-guides/03_Imperfect.pdf', 'assets/resources/conjugation-guides/04_Future_and_Conditional.pdf', 'assets/resources/conjugation-guides/05_Present_Perfect.pdf', 'assets/resources/conjugation-guides/06_Pluperfect.pdf', 'assets/resources/conjugation-guides/07_Future_Perfect_and_Conditional_Perfect.pdf', 'assets/resources/conjugation-guides/08_Present_Subjunctive.pdf', 'assets/resources/conjugation-guides/09_Imperfect_Subjunctive.pdf', 'assets/resources/conjugation-guides/10_Present_Perfect_Subjunctive.pdf', 'assets/resources/conjugation-guides/11_Pluperfect_Subjunctive.pdf', 'assets/resources/conjugation-guides/12_Imperative.pdf', 'assets/resources/grammar-quick-guides/DIRECT-INDIRECT-OBJECTS-Grammar-Quick-Guide.pdf', 'assets/resources/grammar-quick-guides/DIRECT-INDIRECT-OBJECT-PRONOUNS-Grammar-Quick-Guide.pdf', 'assets/resources/grammar-quick-guides/OBJECT-PRONOUNS-PLACEMENT-COMBINATIONS-Grammar-Quick-Guide.pdf', 'assets/resources/grammar-quick-guides/SER-ESTAR-Essential-Guide.pdf', 'assets/resources/grammar-quick-guides/POR-PARA-Essential-Guide.pdf', 'assets/resources/grammar-quick-guides/PRETERITE-IMPERFECT-Essential-Guide.pdf', 'assets/resources/grammar-quick-guides/VERBS-LIKE-GUSTAR-I-Essential-Guide.pdf', 'assets/resources/grammar-quick-guides/VERBS-LIKE-GUSTAR-II-Essential-Guide.pdf', 'assets/resources/grammar-quick-guides/CONDICIONALES-CON-SI-Essential-Guide.pdf', 'assets/resources/grammar-quick-guides/PRONOMINAL-VERBS-Essential-Guide.pdf', 'assets/resources/grammar-quick-guides/VERBOS-DE-CAMBIO-Essential-Guide.pdf', 'assets/resources/grammar-quick-guides/RELATIVE-CLAUSES-AND-RELATIVE-PRONOUNS-Essential-Guide.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-el-restaurante.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-una-cafeteria.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-el-hotel.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-Uber-o-taxi.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-una-tienda-de-ropa.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-el-supermercado.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-el-mercado-o-tianguis.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-la-farmacia.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-el-aeropuerto.pdf', 'assets/resources/real-life-mexican-spanish-conversations/En-una-consulta-medica.pdf']) {
  await copyFile(new URL(file, root), new URL(file, output));
}
await copyFile(new URL('assets/auth.css', root), new URL('assets/auth.css', output));
for (const [page, linkAttributes] of [
  ['index.html', 'data-student-access'],
  ['practice.html', 'class="practice-cta"']
]) {
  const template = await readFile(new URL(page, root), 'utf8');
  const html = template.replace(/<!-- trainer:(\w+) -->/gu, (_, resource) => {
    const trainer = trainers[resource];
    if (!trainer.destination) return trainerNotice;
    return `<a ${linkAttributes} href="/go/${resource}" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-description">Open ${trainer.name} <span aria-hidden="true">→</span></a>`;
  });
  await writeFile(new URL(page, output), html);
}
await writeFile(new URL('_routes.json', output), JSON.stringify({ version: 1, include: ['/api/*', '/student-access', '/student-access/*', '/go/*', '/my-learning-space*', '/practice*', '/resources*', '/course-roadmap*', '/assets/resources/*', '/grammar/*'], exclude: [] }));
await writeFile(new URL('_headers', output), '/\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n\n/index.html\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n\n/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n');
await writeFile(new URL('404.html', output), '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Not found</title><p>Page not found. <a href="/">Return home</a></p></html>');
console.log(`Public assets prepared in ${fileURLToPath(output)}`);

