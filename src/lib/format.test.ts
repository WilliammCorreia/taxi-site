import assert from 'node:assert/strict';
import { test } from 'node:test';
import { atCity, formatPhone, toInternationalPhone } from './format.ts';

test('formatPhone groupe les chiffres par deux', () => {
  assert.equal(formatPhone('0639980000'), '06\u00A039\u00A098\u00A000\u00A000');
});

test('toInternationalPhone remplace le 0 par +33', () => {
  assert.equal(toInternationalPhone('0639980000'), '+33639980000');
});

test('un numéro mal saisi fait échouer le build', () => {
  for (const phone of ['', '06 39 98 00 00', '+33639980000', '063998000', '0039980000']) {
    assert.throws(() => formatPhone(phone), /Numéro invalide/);
    assert.throws(() => toInternationalPhone(phone), /Numéro invalide/);
  }
});

test('atCity contracte les articles Le et Les, et eux seuls', () => {
  assert.equal(atCity('Meaux'), 'à Meaux');
  assert.equal(atCity('Le Pecq'), 'au Pecq');
  assert.equal(atCity('Les Ulis'), 'aux Ulis');
  assert.equal(atCity('La Courneuve'), 'à La Courneuve');
  assert.equal(atCity('Levallois-Perret'), 'à Levallois-Perret');
});
