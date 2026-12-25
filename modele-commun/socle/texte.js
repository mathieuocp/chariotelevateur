export const ech = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// typographie québécoise : espace insécable avant « : », « ? », « ! » et dans les guillemets
export const txt = (t) => ech(t ?? '').replace(/ ([:?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
  .replace(/[\p{L}]+(?:-t)?-(?:il|elle|on|vous|ils|elles)(?![\p{L}])/gu, '<span class="insecable">$&</span>');
