'use strict';
const cfg = window.MARI;
const $ = id => document.getElementById(id);
const whats = `https://wa.me/${cfg.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(cfg.mensaje)}`;
$('whatsapp').href = whats;
$('viewer-whatsapp').href = whats;
$('instagram').href = cfg.instagram;
const dialog = $('menu-dialog'), content = $('viewer-content'), pages = $('pdf-pages'), status = $('viewer-status'), frame = $('drive-frame');
let zoom = 1, active = false;
function say(message) { status.textContent = message; status.hidden = !message; }
function resizePages() {
  const width = Math.max(100, content.clientWidth - 16) * zoom;
  for (const image of pages.children) image.style.width = `${width}px`;
}
function setZoom(value) {
  const old = zoom; const top = content.scrollTop; const left = content.scrollLeft;
  zoom = Math.max(1, Math.min(3, value));
  $('zoom-out').disabled = zoom <= 1; $('zoom-in').disabled = zoom >= 3;
  resizePages();
  if (old !== zoom) { content.scrollTop = top * zoom / old; content.scrollLeft = zoom === 1 ? 0 : left * zoom / old; }
}
function openMenu() {
  dialog.showModal(); active = true;
  content.scrollTop = 0; content.scrollLeft = 0;
  pages.replaceChildren(); frame.hidden = true; frame.removeAttribute('src');
  $('viewer-tools').hidden = false; $('zoom-tools').hidden = true;
  say(''); setZoom(1);
  const drive = cfg.menu.driveId.trim();
  if (drive) {
    const id = encodeURIComponent(drive);
    $('open-pdf').href = `https://drive.google.com/file/d/${id}/view`;
    frame.src = `https://drive.google.com/file/d/${id}/preview`;
    frame.hidden = false; return;
  }
  $('open-pdf').href = cfg.menu.archivo;
  $('zoom-tools').hidden = false;
  for (const [index, path] of cfg.menu.paginas.entries()) {
    const image = document.createElement('img');
    image.alt = `Página ${index + 1} de ${cfg.menu.paginas.length} del menú de Mari Carnes Frías`;
    image.decoding = 'async'; image.loading = index === 0 ? 'eager' : 'lazy';
    image.addEventListener('error', () => { if(active && image.isConnected) say('No se pudo mostrar una página. Toca «Abrir PDF» para consultar el menú original.'); });
    image.src = path; pages.append(image);
  }
  resizePages();
}
$('open-menu').addEventListener('click', openMenu);
$('close-menu').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if(e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { active = false; frame.removeAttribute('src'); pages.replaceChildren(); $('open-menu').focus({preventScroll:true}); });
$('zoom-out').addEventListener('click',()=>setZoom(zoom-.25));
$('zoom-in').addEventListener('click',()=>setZoom(zoom+.25));
$('zoom-reset').addEventListener('click',()=>setZoom(1));
window.addEventListener('resize',()=>{if(active && frame.hidden) resizePages();});
