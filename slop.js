/* slop.css · Optional interactive components. No dependencies. */
(() => {
  'use strict';

  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const element = ref => typeof ref === 'string' ? document.querySelector(ref) : ref;
  const disabled = el => el.matches(':disabled, .disabled, [aria-disabled="true"]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rtl = el => getComputedStyle(el).direction === 'rtl';
  const dialogSelector = 'dialog:is(.modal, .offcanvas)';
  const drawerSelector = ':is(.offcanvas, .offcanvas-sm, .offcanvas-md, .offcanvas-lg, .offcanvas-xl, .offcanvas-xxl)';
  const overlays = new Map();
  const tabSelector = '[data-bs-toggle="tab"], [data-bs-toggle="pill"], [data-bs-toggle="list"]';
  const groupSelector = '[role="tablist"], .nav, .list-group';
  const hintSelector = '[data-bs-toggle="tooltip"], [data-bs-toggle="popover"]';
  const menuSelector = '[data-bs-toggle="dropdown"]';
  const floating = new Map();
  const timers = new WeakMap();
  const animations = new WeakMap();
  let serial = 0;

  function targets(trigger) {
    const ref = trigger.dataset.bsTarget || trigger.getAttribute('href');
    if (!ref || ref === '#') return [];
    try { return all(ref); } catch { return []; }
  }

  function emit(el, type, trigger, detail = {}) {
    return el.dispatchEvent(new CustomEvent('sl:' + type, {
      bubbles: true,
      cancelable: ['show', 'hide', 'slide'].includes(type),
      detail: { trigger, ...detail }
    }));
  }

  function syncCollapse() {
    for (const btn of all('[data-bs-toggle="collapse"]')) {
      const open = targets(btn).some(panel => panel.classList.contains('show'));
      btn.setAttribute('aria-expanded', open);
      btn.classList.toggle('collapsed', !open);
    }
  }

  function collapse(panel, open, trigger) {
    const parent = panel.dataset.bsParent;
    if (open && parent) {
      for (const peer of all('.collapse.show', element(parent) || document)) {
        if (peer !== panel && peer.dataset.bsParent === parent) setOpen(peer, false, trigger);
      }
    }
    const size = panel.classList.contains('collapse-horizontal') ? 'width' : 'height';
    const before = panel.getBoundingClientRect()[size];
    animations.get(panel)?.cancel();
    panel.classList.toggle('show', open);
    syncCollapse();
    const finish = () => {
      animations.delete(panel);
      panel.classList.remove('collapsing');
      emit(panel, open ? 'shown' : 'hidden', trigger);
    };
    if (reduced.matches || !panel.animate) return finish();
    panel.classList.add('collapsing');
    const after = open ? panel.getBoundingClientRect()[size] : 0;
    const animation = panel.animate({ [size]: [before + 'px', after + 'px'] }, { duration: 220, easing: 'ease-out' });
    animations.set(panel, animation);
    animation.onfinish = finish;
  }

  function tabsFor(group) {
    return all(tabSelector, group).filter(tab => tab.closest(groupSelector) === group);
  }

  function selectTab(tab, initial = false) {
    const group = tab.closest(groupSelector);
    if (!group || disabled(tab)) return;
    const tabs = tabsFor(group);
    const prev = tabs.find(el => el.classList.contains('active'));
    if (!initial && (prev === tab || (prev && !emit(prev, 'hide', tab)) || !emit(tab, 'show', prev))) return;
    group.setAttribute('role', 'tablist');
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute('role', 'tab');
      item.setAttribute('aria-selected', selected);
      item.tabIndex = selected ? 0 : -1;
      item.classList.toggle('active', selected);
      for (const pane of targets(item)) {
        item.id ||= 'sl-tab-' + ++serial;
        pane.id ||= 'sl-panel-' + ++serial;
        item.setAttribute('aria-controls', pane.id);
        pane.setAttribute('aria-labelledby', item.id);
        pane.setAttribute('role', 'tabpanel');
        pane.classList.toggle('active', selected);
        pane.classList.toggle('show', selected);
      }
    }
    if (!initial) {
      if (prev) emit(prev, 'hidden', tab);
      emit(tab, 'shown', prev);
    }
  }

  // Clamp menus and place hints on the opposite side when space runs out.
  function position(trigger, box) {
    const gap = 8;
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    const clamp = (n, max) => Math.max(gap, Math.min(n, max - gap));
    const t = trigger.getBoundingClientRect();
    if (box.matches('.dropdown-menu')) {
      box.style.setProperty('--bs-menu-shift-x', '0px');
      box.style.setProperty('--bs-menu-shift-y', '0px');
      box.style.setProperty('--bs-menu-center', -box.offsetWidth / 2 + 'px');
      if (trigger.dataset.bsDisplay === 'static') return;
      const b = box.getBoundingClientRect();
      let y = b.top;
      if (b.bottom > height && t.top - b.height > gap) y = t.top - b.height - gap;
      if (b.top < 0 && t.bottom + b.height < height - gap) y = t.bottom + gap;
      box.style.setProperty('--bs-menu-shift-x', clamp(b.left, width - b.width) - b.left + 'px');
      box.style.setProperty('--bs-menu-shift-y', clamp(y, height - b.height) - b.top + 'px');
      return;
    }
    const w = box.offsetWidth;
    const h = box.offsetHeight;
    let side = trigger.dataset.bsPlacement || 'top';
    if (side === 'start') side = rtl(trigger) ? 'right' : 'left';
    if (side === 'end') side = rtl(trigger) ? 'left' : 'right';
    let x = t.left + (t.width - w) / 2;
    let y = t.top + (t.height - h) / 2;
    if (side === 'left' || side === 'right') {
      const left = t.left - w - gap;
      const right = t.right + gap;
      x = side === 'left' ? (left < gap ? right : left) : (right + w > width - gap ? left : right);
    } else {
      const top = t.top - h - gap;
      const bottom = t.bottom + gap;
      y = side === 'bottom' ? (bottom + h > height - gap ? top : bottom) : (top < gap ? bottom : top);
    }
    x = clamp(x, width - w);
    y = clamp(y, height - h);
    const horizontal = side === 'left' || side === 'right';
    const placement = horizontal ? ((x < t.left) !== rtl(trigger) ? 'start' : 'end') : (y < t.top ? 'top' : 'bottom');
    const prefix = 'bs-' + trigger.dataset.bsToggle + '-';
    box.classList.remove(...['start', 'end', 'top', 'bottom'].map(key => prefix + key));
    box.classList.add(prefix + placement);
    box.style.setProperty('--bs-arrow-x', clamp(t.left + t.width / 2 - x, w) + 'px');
    box.style.setProperty('--bs-arrow-y', clamp(t.top + t.height / 2 - y, h) + 'px');
    box.style.left = x + 'px';
    box.style.top = y + 'px';
  }

  function dismissFloats(except) {
    for (const [btn, box] of floating) {
      if (btn === except || box.contains(except)) continue;
      setOpen(btn, false);
    }
  }

  function showFloat(trigger) {
    const type = trigger.dataset.bsToggle;
    if (type === 'dropdown') {
      const menu = targets(trigger)[0] || trigger.parentElement.querySelector('.dropdown-menu');
      if (!menu) return;
      dismissFloats(trigger);
      trigger.setAttribute('aria-expanded', true);
      menu.classList.add('show');
      floating.set(trigger, menu);
      position(trigger, menu);
      return;
    }
    const { bsTitle, bsContent, bsCustomClass } = trigger.dataset;
    const title = bsTitle || trigger.title;
    if (!title && !bsContent) return;
    if (trigger.title) {
      trigger.dataset.bsTitle = title;
      trigger.removeAttribute('title');
    }
    dismissFloats(trigger);
    const box = document.createElement('div');
    box.id = 'sl-hint-' + ++serial;
    box.className = type + (bsCustomClass ? ' ' + bsCustomClass : '');
    box.setAttribute('role', 'tooltip');
    const add = (kind, text) => {
      const line = document.createElement('div');
      line.className = type + '-' + kind;
      line.textContent = text;
      box.append(line);
    };
    add('arrow', '');
    if (type === 'popover') {
      if (title) add('header', title);
      if (bsContent) add('body', bsContent);
      trigger.setAttribute('aria-expanded', true);
    } else add('inner', title);
    const ids = trigger.getAttribute('aria-describedby') || '';
    trigger.setAttribute('aria-describedby', (ids + ' ' + box.id).trim());
    // A native popover can escape clipping ancestors, including open dialogs.
    if (box.showPopover) box.popover = 'manual';
    const host = trigger.closest('dialog[open], [data-bs-theme]');
    (host && host !== document.documentElement ? host : document.body).append(box);
    box.showPopover?.();
    floating.set(trigger, box);
    position(trigger, box);
  }

  function hideFloat(trigger) {
    const box = floating.get(trigger);
    if (!box) return;
    if (box.matches('.dropdown-menu')) {
      box.classList.remove('show');
    } else {
      box.remove();
      const ids = (trigger.getAttribute('aria-describedby') || '').split(' ').filter(id => id !== box.id);
      if (ids.length) trigger.setAttribute('aria-describedby', ids.join(' '));
      else trigger.removeAttribute('aria-describedby');
    }
    if (trigger.dataset.bsToggle !== 'tooltip') trigger.setAttribute('aria-expanded', false);
    floating.delete(trigger);
  }

  function scheduleToast(el) {
    clearTimeout(timers.get(el));
    if (el.dataset.bsAutohide !== 'false' && el.classList.contains('show') && !el.matches(':focus-within, :hover')) {
      timers.set(el, setTimeout(() => setOpen(el, false), Number(el.dataset.bsDelay) || 5000));
    }
  }

  function isOpen(el) {
    if (el.matches(dialogSelector)) return el.open;
    if (el.matches(menuSelector + ', ' + hintSelector)) return floating.has(el);
    if (el.matches('[data-bs-toggle="button"], ' + tabSelector)) return el.classList.contains('active');
    if (el.matches('.alert')) return !el.hidden && el.isConnected;
    return el.classList.contains('show');
  }

  // Existing Bootstrap layouts commonly wrap a dialog in a regular div.
  // Native dialogs below handle their own top layer, focus and Escape.
  function overlay(el, open, trigger) {
    const modal = el.matches('.modal');
    if (open) {
      const backdrop = document.createElement('div');
      const close = () => {
        if (el.dataset.bsBackdrop !== 'static') setOpen(el, false);
      };
      if (el.dataset.bsBackdrop !== 'false') {
        backdrop.className = (modal ? 'modal' : 'offcanvas') + '-backdrop show';
        backdrop.addEventListener('click', close);
        el.before(backdrop);
      }
      overlays.set(el, { backdrop, restore: trigger || document.activeElement });
      el.classList.add('show');
      el.removeAttribute('aria-hidden');
      if (el.dataset.bsScroll !== 'true' || el.dataset.bsBackdrop !== 'false') {
        el.setAttribute('aria-modal', 'true');
      }
      el.setAttribute('role', 'dialog');
      if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
      (el.querySelector('[autofocus]') || el).focus();
    } else {
      const state = overlays.get(el);
      for (const btn of floating.keys()) if (el.contains(btn)) hideFloat(btn);
      state?.backdrop.remove();
      el.classList.remove('show');
      el.removeAttribute('aria-modal');
      el.removeAttribute('role');
      el.setAttribute('aria-hidden', 'true');
      overlays.delete(el);
      state?.restore?.focus();
    }
    document.body.classList.toggle('modal-open', [...overlays.keys()].some(node => node.dataset.bsScroll !== 'true'));
  }

  // The data API and programmatic API share transitions and lifecycle events.
  function setOpen(el, open, trigger = null) {
    if (!el) return;
    if (el.matches(tabSelector)) return open && selectTab(el);
    if (el.matches('.toast') && open && isOpen(el)) return scheduleToast(el);
    if (isOpen(el) === open || !emit(el, open ? 'show' : 'hide', trigger)) return;
    if (el.matches('.collapse')) return collapse(el, open, trigger);
    if (el.matches(dialogSelector)) {
      if (open) {
        if (el.hasAttribute('data-bs-docked')) return;
        if (el.dataset.bsBackdrop === 'false' && el.dataset.bsScroll === 'true') el.show();
        else el.showModal();
      } else {
        el.close();
        return; // The native close event also covers forms with method="dialog".
      }
    } else if (el.matches('.modal, ' + drawerSelector)) {
      if (!el.hasAttribute('data-bs-docked') || !open) overlay(el, open, trigger);
    } else if (el.matches(menuSelector + ', ' + hintSelector)) {
      if (open) showFloat(el);
      else hideFloat(el);
    } else if (el.matches('[data-bs-toggle="button"]')) {
      el.classList.toggle('active', open);
      el.setAttribute('aria-pressed', open);
    } else if (el.matches('.alert') && !open) {
      emit(el, 'hidden', trigger);
      el.remove();
      return;
    } else {
      el.classList.toggle('show', open);
      if (el.matches('.toast')) {
        el.classList.toggle('showing', open);
        scheduleToast(el);
      }
    }
    emit(el, open ? 'shown' : 'hidden', trigger);
  }

  function switchOpen(el, trigger) {
    if (el) setOpen(el, !isOpen(el), trigger);
  }

  function slides(el) {
    return all('.carousel-item', el).filter(slide => slide.closest('.carousel') === el);
  }

  function indicate(el, index) {
    for (const btn of all('[data-bs-slide-to]', el)) {
      const selected = Number(btn.dataset.bsSlideTo) === index;
      btn.classList.toggle('active', selected);
      if (selected) btn.setAttribute('aria-current', true);
      else btn.removeAttribute('aria-current');
    }
  }

  function cycle(el) {
    clearTimeout(timers.get(el));
    if (el.dataset.bsRide !== 'carousel' || reduced.matches || el.matches(':focus-within, :hover')) return;
    const active = el.querySelector('.carousel-item.active');
    const interval = Number(active?.dataset.bsInterval || el.dataset.bsInterval || 5000);
    if (interval > 0) {
      timers.set(el, setTimeout(() => {
        if (!el.isConnected) return;
        if (!document.hidden && el.getClientRects().length) slide(el, 'next');
        else cycle(el);
      }, interval));
    }
  }

  function slide(el, to, trigger) {
    if (!el || animations.has(el)) return;
    const items = slides(el);
    const from = items.findIndex(item => item.classList.contains('active'));
    if (from < 0) return;
    const prev = to === 'prev' || Number(to) < from;
    const move = to === 'prev' || to === 'next';
    let index = move ? from + (prev ? -1 : 1) : Number(to);
    if (move && el.dataset.bsWrap !== 'false') index = (items.length + index) % items.length;
    if (!items[index] || index === from || !emit(el, 'slide', trigger, { from, to: index })) return;
    clearTimeout(timers.get(el));
    const a = items[from];
    const b = items[index];
    const entering = prev ? 'carousel-item-prev' : 'carousel-item-next';
    const finish = () => {
      a.classList.remove('active');
      b.classList.remove(entering);
      b.classList.add('active');
      el.removeAttribute('data-bs-animating');
      animations.delete(el);
      indicate(el, index);
      emit(el, 'slid', trigger, { from, to: index });
      cycle(el);
    };
    if (!b.animate || reduced.matches) return finish();
    const fade = el.classList.contains('carousel-fade');
    const motion = { duration: 360, easing: 'ease-in-out' };
    const direction = (prev !== rtl(el)) ? -100 : 100;
    el.setAttribute('data-bs-animating', '');
    b.classList.add(entering);
    a.animate(fade ? { opacity: [1, 0] } : { translate: ['0', -direction + '%'] }, motion);
    const animation = b.animate(fade ? { opacity: [0, 1] } : { translate: [direction + '%', '0'] }, motion);
    animations.set(el, animation);
    animation.onfinish = finish;
  }

  function spy(el) {
    const nav = targets(el)[0];
    if (!nav) return;
    const page = el === document.body;
    const scroller = page ? document.scrollingElement : el;
    const y = (page ? 0 : el.getBoundingClientRect().top) + Number(el.dataset.bsOffset ?? 10);
    const links = all('a[href^="#"]', nav);
    const atEnd = scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop <= 1;
    let active;
    for (const link of links) {
      const section = targets(link)[0];
      if (!section?.getClientRects().length || !el.contains(section)) continue;
      if (!active || atEnd || section.getBoundingClientRect().top <= y) active = link;
    }
    if (active?.getAttribute('aria-current') === 'location') return;
    for (const link of links) {
      link.classList.toggle('active', link === active);
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    if (active) emit(el, 'activate', active);
  }

  function dock() {
    for (const panel of all(drawerSelector)) {
      const inline = getComputedStyle(panel).getPropertyValue('--bs-docked').trim() === '1';
      if (inline && isOpen(panel)) setOpen(panel, false);
      if (inline) panel.removeAttribute('aria-hidden');
      panel.toggleAttribute('data-bs-docked', inline);
    }
  }

  let frame;
  function scheduleLayout() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      for (const [btn, box] of floating) {
        if (!btn.isConnected || !btn.getClientRects().length) hideFloat(btn);
        else position(btn, box);
      }
      for (const container of all('[data-bs-spy="scroll"]')) spy(container);
    });
  }

  function refresh() {
    syncCollapse();
    dock();
    for (const btn of all('[data-bs-toggle="button"]')) {
      const pressed = btn.classList.contains('active') || btn.getAttribute('aria-pressed') === 'true';
      btn.classList.toggle('active', pressed);
      btn.setAttribute('aria-pressed', pressed);
    }
    const groups = new Set(all(tabSelector).map(tab => tab.closest(groupSelector)).filter(Boolean));
    for (const group of groups) {
      const tabs = tabsFor(group).filter(tab => !disabled(tab));
      const active = tabs.find(tab => tab.classList.contains('active')) || tabs[0];
      if (active) selectTab(active, true);
    }
    for (const el of all('.carousel')) {
      el.classList.toggle('pointer-event', el.dataset.bsTouch !== 'false');
      const items = slides(el);
      if (items.length === 0) continue;
      const index = Math.max(0, items.findIndex(item => item.classList.contains('active')));
      items[index].classList.add('active');
      indicate(el, index);
      cycle(el);
    }
    for (const toast of all('.toast.show')) scheduleToast(toast);
    for (const form of all('form.needs-validation')) form.noValidate = true;
    scheduleLayout();
  }

  document.addEventListener('click', event => {
    const at = event.target;
    for (const [btn, box] of floating) {
      if (btn.contains(at)) continue;
      const inside = box.contains(at);
      if (box.matches('.dropdown-menu')) {
        const mode = btn.dataset.bsAutoClose;
        if (mode === 'false' || mode === (inside ? 'outside' : 'inside')) continue;
        if (inside && !at.closest('.dropdown-item')) continue;
      } else if (inside) continue;
      setOpen(btn, false, at);
    }
    if (at.matches(dialogSelector) && at.dataset.bsBackdrop !== 'static') {
      const rect = at.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) setOpen(at, false);
    }
    if (at.matches('.modal.show:not(dialog)') && !['static', 'false'].includes(at.dataset.bsBackdrop)) {
      setOpen(at, false);
    }

    const btn = at.closest('[data-bs-toggle], [data-bs-dismiss], [data-bs-slide], [data-bs-slide-to]');
    if (!btn || event.defaultPrevented) return;
    if (btn.dataset.bsToggle === 'tooltip' || (btn.dataset.bsToggle === 'popover' && btn.dataset.bsTrigger === 'focus')) return;
    event.preventDefault();
    if (disabled(btn)) return;
    const { bsToggle, bsDismiss, bsSlide, bsSlideTo } = btn.dataset;
    const items = targets(btn);
    if (bsDismiss) {
      const panel = items[0] || btn.closest(bsDismiss === 'offcanvas' ? drawerSelector : '.' + CSS.escape(bsDismiss));
      setOpen(panel, false, btn);
    } else if (bsSlide || bsSlideTo) {
      slide(items[0] || btn.closest('.carousel'), bsSlide || bsSlideTo, btn);
    } else if (btn.matches(tabSelector)) {
      selectTab(btn);
    } else if (bsToggle === 'button' || bsToggle === 'dropdown' || bsToggle === 'popover') {
      switchOpen(btn, btn);
    } else if (bsToggle === 'toast') {
      setOpen(items[0], true, btn);
    } else if (['collapse', 'offcanvas', 'modal'].includes(bsToggle)) {
      for (const panel of items) switchOpen(panel, btn);
    }
  });

  document.addEventListener('close', event => {
    if (!event.target.matches(dialogSelector)) return;
    for (const btn of floating.keys()) {
      if (event.target.contains(btn)) hideFloat(btn);
    }
    emit(event.target, 'hidden');
  }, true);

  document.addEventListener('cancel', event => {
    if (!event.target.matches(dialogSelector)) return;
    event.preventDefault();
    if (event.target.dataset.bsKeyboard !== 'false') setOpen(event.target, false);
  }, true);

  function nextItem(items, current, key, reverse = false) {
    if (key === 'Home') return items[0];
    if (key === 'End') return items.at(-1);
    const backwards = (key === 'ArrowUp' || key === 'ArrowLeft') !== reverse;
    const i = items.indexOf(current);
    if (i < 0) return backwards ? items.at(-1) : items[0];
    return items[(i + (backwards ? -1 : 1) + items.length) % items.length];
  }

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const at = event.target;
    const key = event.key;
    if (key === 'Escape' && floating.size) {
      event.preventDefault();
      const [btn, box] = Array.from(floating).at(-1);
      if (box.contains(at)) btn.focus();
      setOpen(btn, false);
      return;
    }
    const layer = at.closest?.('dialog[open]') ? null : [...overlays.keys()].at(-1);
    if (layer && key === 'Escape' && layer.dataset.bsKeyboard !== 'false') {
      event.preventDefault();
      setOpen(layer, false);
      return;
    }
    if (layer?.hasAttribute('aria-modal') && key === 'Tab') {
      const controls = all('a[href], input, button, select, textarea, [tabindex]', layer)
        .filter(node => node.tabIndex >= 0 && !disabled(node) && node.getClientRects().length);
      if (!controls.length || !layer.contains(at) || (event.shiftKey ? at === controls[0] || at === layer : at === controls.at(-1))) {
        event.preventDefault();
        (controls.at(event.shiftKey ? -1 : 0) || layer).focus();
      }
    }
    if (!(at instanceof Element) || at.matches('input, textarea, select, [contenteditable]')) return;
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(key)) return;
    const tab = at.closest(tabSelector);
    const menu = at.closest('.dropdown-menu');
    const opener = at.closest(menuSelector) || (menu && Array.from(floating.keys()).find(btn => floating.get(btn) === menu));
    const carousel = at.closest('.carousel');
    const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';
    if (tab && tab.closest(groupSelector)) {
      event.preventDefault();
      const tabs = tabsFor(tab.closest(groupSelector)).filter(item => !disabled(item));
      const next = nextItem(tabs, tab, key, horizontal && rtl(tab));
      if (next) { selectTab(next); next.focus(); }
    } else if (opener && !horizontal && !disabled(opener)) {
      event.preventDefault();
      setOpen(opener, true);
      const box = floating.get(opener);
      if (!box) return;
      const options = all('.dropdown-item', box).filter(item => !disabled(item) && item.getClientRects().length);
      nextItem(options, at.closest('.dropdown-item'), key)?.focus();
    } else if (carousel && horizontal && carousel.dataset.bsKeyboard !== 'false') {
      event.preventDefault();
      slide(carousel, (key === 'ArrowLeft') !== rtl(carousel) ? 'prev' : 'next', at);
    }
  });

  for (const name of ['pointerover', 'pointerout', 'focusin', 'focusout']) {
    document.addEventListener(name, event => {
      const entering = name === 'pointerover' || name === 'focusin';
      const at = event.target;
      const within = el => event.relatedTarget instanceof Node && el.contains(event.relatedTarget);
      const hint = at.closest(hintSelector);
      if (hint && !disabled(hint) && !within(hint)) {
        const focus = name.startsWith('focus');
        if (hint.dataset.bsToggle === 'tooltip') {
          if (entering || !hint.matches(focus ? ':hover' : ':focus-within')) setOpen(hint, entering, hint);
        } else if (focus && hint.dataset.bsTrigger === 'focus') {
          setOpen(hint, entering, hint);
        }
      }
      if (name === 'focusout') {
        for (const [btn, box] of floating) {
          if (box.matches('.dropdown-menu') && !within(btn) && !within(box) && !['false', 'inside'].includes(btn.dataset.bsAutoClose)) {
            setOpen(btn, false);
          }
        }
      }
      const timed = at.closest('.toast, .carousel');
      if (timed && !within(timed)) {
        clearTimeout(timers.get(timed));
        if (!entering) requestAnimationFrame(() => timed.matches('.toast') ? scheduleToast(timed) : cycle(timed));
      }
    });
  }

  let swipe;
  document.addEventListener('pointerdown', event => {
    const el = event.target.closest('.carousel');
    swipe = el && event.pointerType !== 'mouse' && el.dataset.bsTouch !== 'false'
      ? { el, x: event.clientX, id: event.pointerId } : null;
  });
  document.addEventListener('pointerup', event => {
    if (swipe?.id !== event.pointerId) return;
    const distance = swipe.x - event.clientX;
    if (Math.abs(distance) > 45) slide(swipe.el, (distance < 0) !== rtl(swipe.el) ? 'prev' : 'next');
    swipe = null;
  });

  document.addEventListener('submit', event => {
    const form = event.target;
    if (!form.matches('form.needs-validation') || event.submitter?.formNoValidate) return;
    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      event.preventDefault();
      form.querySelector(':is(input, textarea, select):invalid')?.focus();
    }
  }, true);
  document.addEventListener('reset', event => {
    if (event.target.matches('form.needs-validation')) event.target.classList.remove('was-validated');
  });

  document.addEventListener('scroll', scheduleLayout, { capture: true, passive: true });
  window.addEventListener('resize', () => { dock(); scheduleLayout(); });
  reduced.addEventListener('change', refresh);
  window.Slop = Object.freeze({
    show: ref => setOpen(element(ref), true),
    hide: ref => setOpen(element(ref), false),
    toggle: ref => switchOpen(element(ref)),
    slide: (ref, to) => slide(element(ref), to),
    refresh
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh, { once: true });
  else refresh();
})();
