import test from 'node:test';
import assert from 'node:assert/strict';
import {pureGoldWeight,pricePerPureGram,unitPrice,validQuantity} from '../src/utils/productPricing.mjs';
import {cartSubtotal} from '../src/utils/cart.mjs';
test('ducat uses pure gold content, not gross weight',()=>{const p={grams:13.96,purity:.986,price:191453};assert.ok(Math.abs(pureGoldWeight(p)-13.76456)<1e-9);assert.ok(Math.abs(pricePerPureGram(p)-13909.125331)<.001);assert.equal(pricePerPureGram({price:1}),null)});
test('quantity validation and tier pricing agree with cart totals',()=>{const p={id:'fixture',price:100,tiers:[{min:10,price:90},{min:5,price:95}]};assert.equal(unitPrice(p,4),100);assert.equal(unitPrice(p,5),95);assert.equal(unitPrice(p,10),90);assert.equal(cartSubtotal([p],{fixture:10}),900);assert.equal(validQuantity(''),1);assert.equal(validQuantity('bad'),1);assert.equal(validQuantity(3.9),3);assert.equal(validQuantity(100),99);assert.equal(validQuantity(8,5),5)});
