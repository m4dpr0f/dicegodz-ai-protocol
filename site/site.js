// On every page: a folded part opens when an address points inside it (old links to a helper's card still lead to that card).
const show = () => { let x = null; try { x = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))) } catch {} if (!x) return
  let opened = false; for (let d = x.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) if (!d.open) opened = d.open = true
  if (opened) x.scrollIntoView() }
show(); addEventListener('hashchange', show)
