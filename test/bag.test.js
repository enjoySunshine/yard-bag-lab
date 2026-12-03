const test = require('node:test');
const assert = require('node:assert');
const collect = require('../index.js').collect;
test('a mark inside the square is collected', () => {
  const polys = { type:'FeatureCollection', features:[
    { type:'Feature', properties:{name:'box'}, geometry:{ type:'Polygon', coordinates:[[[0,0],[4,0],[4,4],[0,4],[0,0]]] } }
  ]};
  const points = { type:'FeatureCollection', features:[
    { type:'Feature', properties:{glow:6}, geometry:{ type:'Point', coordinates:[1,1] } },
    { type:'Feature', properties:{glow:9}, geometry:{ type:'Point', coordinates:[8,8] } }
  ]};
  const out = collect(polys, points, 'glow', 'bag');
  assert.deepStrictEqual(out.features[0].properties.bag, [6]);
  assert.strictEqual(out.features[0].properties.name, 'box');
});
