// Navegação Arcade Unificada 100% Teclado + Controle Bluetooth (Bora Pra Rua)
// Compartilhada por todos os modais e menus sem precisar encostar no mouse!

const MODAL_PRIORITY_IDS = [
  'controls-modal',
  'continue-modal',
  'suggest-modal',
  'guide-modal',
  'pause-modal',
  'tower-modal',
  'roster-modal',
  'splash-modal',
  'title-modal',
  'victory-actions-bar'
];

const PRIMARY_SELECTOR_BY_MODAL = {
  'controls-modal': '#btn-controls-close',
  'continue-modal': '#btn-continue-yes',
  'suggest-modal': '#suggest-input, #btn-suggest-submit',
  'guide-modal': '#btn-guide-close',
  'pause-modal': '#btn-pause-resume',
  'tower-modal': '#btn-tower-start, #btn-tower-next, button.primary',
  'roster-modal': '#wizard-step-mode:not([hidden]) .wizard-choice-card, #wizard-step-level:not([hidden]) .wizard-choice-card.is-recommended, #wizard-step-level:not([hidden]) .wizard-choice-card, #btn-roster-start:not([hidden]):not(:disabled), .roster-slot.selected, .roster-slot',
  'splash-modal': '#btn-splash-gate, #btn-splash-start',
  'title-modal': '#btn-title-tower, #btn-title-versus, #btn-title-roster',
  'victory-actions-bar': '#btn-victory-rematch, #btn-victory-next-floor'
};

export function getTopActiveModal() {
  for (let i = 0; i < MODAL_PRIORITY_IDS.length; i++) {
    const el = document.getElementById(MODAL_PRIORITY_IDS[i]);
    if (el && !el.hidden) return el;
  }
  return null;
}

export function getFocusableItems(modal) {
  if (!modal) return [];
  const raw = modal.querySelectorAll('button, [role="option"], a[href], input:not([type="hidden"]), textarea');
  const out = [];
  for (let i = 0; i < raw.length; i++) {
    const el = raw[i];
    if (el.disabled || el.hidden) continue;
    if (el.offsetParent === null) continue;
    out.push(el);
  }
  return out;
}

export function focusPrimaryInModal(modal = null) {
  const m = modal || getTopActiveModal();
  if (!m) return null;
  const sel = PRIMARY_SELECTOR_BY_MODAL[m.id];
  if (sel) {
    const candidates = m.querySelectorAll(sel);
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!el.disabled && !el.hidden && el.offsetParent !== null) {
        try { el.focus({ preventScroll: false }); } catch (_) {}
        return el;
      }
    }
  }
  const items = getFocusableItems(m);
  if (items.length > 0) {
    try { items[0].focus({ preventScroll: false }); } catch (_) {}
    return items[0];
  }
  return null;
}

export function moveFocus2D(modal, dx, dy, sound = null) {
  if (!modal) return null;

  // No Guia de Golpes, ↑/↓ rolam suavemente o conteúdo legível!
  if (modal.id === 'guide-modal' && dy !== 0) {
    const scrollBox = modal.querySelector('.guide-scroll');
    if (scrollBox) {
      scrollBox.scrollBy({ top: dy * 130, behavior: 'smooth' });
      if (sound && typeof sound.playUiCursor === 'function') sound.playUiCursor();
      return scrollBox;
    }
  }

  const items = getFocusableItems(modal).filter((el) => el.tagName === 'BUTTON' || el.tagName === 'A' || el.getAttribute('role') === 'option');
  if (!items.length) return null;

  let cur = items.includes(document.activeElement) ? document.activeElement : null;
  if (!cur) {
    cur = focusPrimaryInModal(modal) || items[0];
    if (sound && typeof sound.playUiCursor === 'function') sound.playUiCursor();
    return cur;
  }

  const r = cur.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  let best = null;
  let bestScore = Infinity;

  for (let i = 0; i < items.length; i++) {
    const el = items[i];
    if (el === cur) continue;
    const q = el.getBoundingClientRect();
    const ex = q.left + q.width / 2 - cx;
    const ey = q.top + q.height / 2 - cy;
    const along = dx ? ex * dx : ey * dy;
    const across = dx ? Math.abs(ey) : Math.abs(ex);
    if (along <= 4) continue;
    const score = along + across * 2.1;
    if (score < bestScore) {
      bestScore = score;
      best = el;
    }
  }

  // Fallback wrap linear se chegou na borda de uma coluna/lista vertical
  if (!best && items.length > 1) {
    const idx = items.indexOf(cur);
    const delta = (dx > 0 || dy > 0) ? 1 : -1;
    best = items[(idx + delta + items.length) % items.length];
  }

  if (best) {
    try { best.focus({ preventScroll: false }); } catch (_) {}
    try { best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (_) {}
    if (sound && typeof sound.playUiCursor === 'function') sound.playUiCursor();
  }
  return best || cur;
}

export function bindKeyboardMenuNav({ sound, onEscape, onToggleStage, isHudEditing, isSplashOpen }) {
  window.addEventListener('keydown', (e) => {
    const isEditable = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable);
    if (document.documentElement.dataset.rebinding === '1') return;

    if (e.key === 'Escape') {
      if (onEscape) onEscape(e);
      return;
    }

    if (isEditable) return;
    if (isHudEditing && isHudEditing()) return;
    if (isSplashOpen && isSplashOpen()) return;

    const modal = getTopActiveModal();
    if (!modal || modal.id === 'splash-modal') return;

    // Trap de Tab estritamente dentro do modal ativo (nunca vaza pros botões atrás!)
    if (e.key === 'Tab') {
      const items = getFocusableItems(modal);
      if (items.length > 0) {
        e.preventDefault();
        const curIdx = items.indexOf(document.activeElement);
        const dir = e.shiftKey ? -1 : 1;
        const nextIdx = curIdx < 0 ? 0 : (curIdx + dir + items.length) % items.length;
        try { items[nextIdx].focus({ preventScroll: false }); } catch (_) {}
        if (sound && typeof sound.playUiCursor === 'function') sound.playUiCursor();
      }
      return;
    }

    // Rolagem rápida no Guia (? GOLPES)
    if (modal.id === 'guide-modal' && (e.code === 'PageDown' || e.code === 'PageUp')) {
      const scrollBox = modal.querySelector('.guide-scroll');
      if (scrollBox) {
        e.preventDefault();
        scrollBox.scrollBy({ top: e.code === 'PageDown' ? 300 : -300, behavior: 'smooth' });
      }
      return;
    }

    // Atalho C no Elenco para trocar cenário (Luta Livre)
    if (modal.id === 'roster-modal' && e.code === 'KeyC' && onToggleStage) {
      e.preventDefault();
      onToggleStage();
      return;
    }

    // Backspace volta/fecha modal (como botão B no controle)
    if (e.code === 'Backspace' && onEscape) {
      e.preventDefault();
      onEscape(e);
      return;
    }

    // Navegação 2D por Setas e WASD
    let dx = 0;
    let dy = 0;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') dx = -1;
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') dx = 1;
    else if (e.code === 'ArrowUp' || e.code === 'KeyW') dy = -1;
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') dy = 1;

    if (dx !== 0 || dy !== 0) {
      e.preventDefault();
      moveFocus2D(modal, dx, dy, sound);
      return;
    }

    // Enter / Espaço confirma o botão focado ou o CTA principal do modal
    if (e.code === 'Enter' || e.code === 'Space') {
      if (modal.id === 'tower-modal') return; // tower-modal já trata Enter/Space direto
      if (modal.id === 'guide-modal' && e.code === 'Space') {
        const scrollBox = modal.querySelector('.guide-scroll');
        if (scrollBox) {
          e.preventDefault();
          scrollBox.scrollBy({ top: 260, behavior: 'smooth' });
          return;
        }
      }
      e.preventDefault();
      if (sound) sound.unlock();

      // No Elenco/Assistente Guiado, Enter clica no item focado (passo 1/2 ou lutador/lutar/trocar)
      if (modal.id === 'roster-modal' && e.code === 'Enter') {
        const active = document.activeElement;
        if (active && modal.contains(active) && typeof active.click === 'function') {
          active.click();
          return;
        }
        const goBtn = modal.querySelector('#btn-roster-start');
        if (goBtn && !goBtn.hidden && !goBtn.disabled && goBtn.offsetParent !== null) {
          goBtn.click();
          return;
        }
      }

      const active = document.activeElement;
      if (active && modal.contains(active) && typeof active.click === 'function') {
        active.click();
      } else {
        const primary = focusPrimaryInModal(modal);
        if (primary && typeof primary.click === 'function') primary.click();
      }
    }
  });
}
