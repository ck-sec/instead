// The number of the sticker stands after the question mark. Only an iPhone knows what to do with it.
const n = location.search.slice(1), a = document.getElementById('open');
if (/^[0-9a-z]{6,24}$/.test(n) && /iPhone/.test(navigator.userAgent)) { a.href = 'instead://s?' + n; a.hidden = false; }
