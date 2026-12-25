export const ech = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// typographie du Québec (usage de l'OQLF) : apostrophe courbe, espace insécable avant « : » et dans les guillemets, aucune avant « ? » et « ! »,
// espace insécable dans les milliers et entre un nombre et son unité
export const txt = (t) => ech(t ?? '').replace(/'/g, '\u2019').replace(/ ([?!])/g, '$1').replace(/ ([:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
  .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (?=(?:kg|km|m|min|minutes|ans|%)(?![\p{L}]))/gu, '$1\u00a0')
  .replace(/(?<![\d\p{L}])(\d{1,2})e(?![\p{L}\d])/gu, '$1<sup>e</sup>')
  .replace(/[\p{L}]+(?:-t)?-(?:il|elle|on|vous|ils|elles)(?![\p{L}])/gu, '<span class="insecable">$&</span>');
