// Bootstrap — runs BEFORE shared.jsx / direction-b.jsx so that
// window.__resources is available when those modules evaluate.
// (The original bundle used a runtime UUID->blob-URL table; we now use
// pre-extracted /img/*.jpg paths.)
export const __resources = {
  'smashClassic': '/img/smashClassic.jpg',
  'heroA': '/img/heroA.jpg',
  'heroB': '/img/heroB.jpg',
  'nuggets': '/img/nuggets.jpg',
  'smashJalapeno': '/img/smashJalapeno.jpg',
  'hands': '/img/hands.jpg',
  'grill': '/img/grill.jpg',
  'table': '/img/table.jpg',
  'heroD': '/img/heroD.jpg',
  'street': '/img/street.jpg',
  'heroC': '/img/heroC.jpg',
  'tiramisu': '/img/tiramisu.jpg',
  'fries': '/img/fries.jpg',
  'falafel': '/img/falafel.jpg',
  'wings': '/img/wings.jpg',
  'sweetfries': '/img/sweetfries.jpg',
  'smashBacon': '/img/smashBacon.jpg',
  'currydouble': '/img/currydouble.jpg',
  'curry': '/img/curry.jpg',
  'hotdog': '/img/hotdog.jpg',
};

window.__resources = __resources;
