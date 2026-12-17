// Difference record factory shared by every venue file.
// side: R = appears only in second take, L = only in original,
// C = colour change between panels. size is the patch diameter in px.
export const D = (x, y, type, side, label, color, color2, size) =>
  ({ x, y, type, side, label, color, color2, size: size || 46 });
