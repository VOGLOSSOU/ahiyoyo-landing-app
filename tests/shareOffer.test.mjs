import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../lib/groupageOffers.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } });
const mod = new vm.SourceTextModule(outputText);
await mod.link(() => { throw Error('Unexpected dependency'); });
await mod.evaluate();
const { shareOffer, detailUrl } = mod.namespace;
const offer = {
  id: 'test/id', titre: 'Offre Chine - Bénin', reference: 'TEST', statut: 'OUVERT',
  corridor: { villeDepart: 'Yiwu', paysDepart: 'Chine', villeDestination: 'Cotonou', paysDestination: 'Bénin' },
  tarifActuelParCbm: '220000', tarifActuelParKg: 9500,
  dateClotureCible: '2026-11-30', dateDepartEstimee: '2026-12-05', delaiJours: 45,
  adresseDepot: 'Adresse publique', instructionsDepot: 'Instructions publiques',
};
test('Both types share rate, dates, delay, deposit details and canonical link', () => {
  for (const kind of ['maritime', 'air']) {
    const entry = { kind, offer };
    const text = shareOffer(entry);
    assert.ok(text.includes('FCFA / ' + (kind === 'maritime' ? 'CBM' : 'KG')));
    assert.match(text, /Yiwu, Chine/);
    assert.match(text, /Date limite de dépôt : 30 nov\. 2026/);
    assert.match(text, /Départ estimé : 5 déc\. 2026/);
    assert.match(text, /45 jours après le départ réel/);
    assert.match(text, /Adresse publique/);
    assert.match(text, /Instructions publiques/);
    assert.ok(text.endsWith(detailUrl(entry)));
    assert.ok(text.includes('test%2Fid'));
  }
});
test('Unknown dates, delay and price are not fabricated', () => {
  for (const value of [null, undefined, 'invalid']) {
    const text = shareOffer({ kind: 'air', offer: { ...offer, dateClotureCible: value, dateDepartEstimee: value, delaiJours: null, tarifActuelParKg: value } });
    assert.match(text, /Date limite de dépôt : à confirmer/);
    assert.match(text, /Départ estimé : à confirmer/);
    assert.match(text, /Tarif à consulter/);
    assert.ok(!text.includes('Délai estimatif'));
    assert.ok(!text.includes('Invalid Date'));
  }
});
test('Singular delay and operating timezone are explicit', () => {
  const text = shareOffer({ kind: 'air', offer: { ...offer, delaiJours: 1, dateDepartEstimee: '2026-11-30T23:30:00Z' } });
  assert.match(text, /1 jour après le départ réel/);
  assert.match(text, /Départ estimé : 1 déc\. 2026/);
});
