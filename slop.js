/* slop.css · Optional interactive components. No dependencies. */
(() => {
  'use strict';

  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const element = ref => typeof ref === 'string' ? document.querySelector(ref) : ref;
  const disabled = el => el.matches(':disabled, .sl-disabled, [aria-disabled="true"]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rtl = el => getComputedStyle(el).direction === 'rtl';
  const dialogSelector = 'dialog:is(.sl-modal, .sl-offcanvas)';
  const tabSelector = '[data-sl-toggle="tab"], [data-sl-toggle="pill"], [data-sl-toggle="list"]';
  const groupSelector = '[role="tablist"], .sl-nav, .sl-list-group';
  const hintSelector = '[data-sl-toggle="tooltip"], [data-sl-toggle="popover"]';
  const menuSelector = '[data-sl-toggle="dropdown"]';
  const floating = new Map();
  const timers = new WeakMap();
  const animations = new WeakMap();
  let serial = 0;

  function targets(trigger) {
    const ref = trigger.dataset.slTarget || trigger.getAttribute('href');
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
    for (const btn of all('[data-sl-toggle="collapse"]')) {
      const open = targets(btn).some(panel => panel.classList.contains('sl-show'));
      btn.setAttribute('aria-expanded', open);
      btn.classList.toggle('sl-collapsed', !open);
    }
  }

  function collapse(panel, open, trigger) {
    const parent = panel.dataset.slParent;
    if (open && parent) {
      for (const peer of all('.sl-collapse.sl-show', element(parent) || document)) {
        if (peer !== panel && peer.dataset.slParent === parent) setOpen(peer, false, trigger);
      }
    }
    const size = panel.classList.contains('sl-collapse-horizontal') ? 'width' : 'height';
    const before = panel.getBoundingClientRect()[size];
    animations.get(panel)?.cancel();
    panel.classList.toggle('sl-show', open);
    syncCollapse();
    const finish = () => {
      animations.delete(panel);
      panel.classList.remove('sl-collapsing');
      emit(panel, open ? 'shown' : 'hidden', trigger);
    };
    if (reduced.matches || !panel.animate) return finish();
    panel.classList.add('sl-collapsing');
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
    const prev = tabs.find(el => el.classList.contains('sl-active'));
    if (!initial && (prev === tab || (prev && !emit(prev, 'hide', tab)) || !emit(tab, 'show', prev))) return;
    group.setAttribute('role', 'tablist');
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute('role', 'tab');
      item.setAttribute('aria-selected', selected);
      item.tabIndex = selected ? 0 : -1;
      item.classList.toggle('sl-active', selected);
      for (const pane of targets(item)) {
        item.id ||= 'sl-tab-' + ++serial;
        pane.id ||= 'sl-panel-' + ++serial;
        item.setAttribute('aria-controls', pane.id);
        pane.setAttribute('aria-labelledby', item.id);
        pane.setAttribute('role', 'tabpanel');
        pane.classList.toggle('sl-active', selected);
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
    if (box.matches('.sl-dropdown-menu')) {
      box.style.setProperty('--sl-menu-shift-x', '0px');
      box.style.setProperty('--sl-menu-shift-y', '0px');
      box.style.setProperty('--sl-menu-center', -box.offsetWidth / 2 + 'px');
      if (trigger.dataset.slDisplay === 'static') return;
      const b = box.getBoundingClientRect();
      let y = b.top;
      if (b.bottom > height && t.top - b.height > gap) y = t.top - b.height - gap;
      if (b.top < 0 && t.bottom + b.height < height - gap) y = t.bottom + gap;
      box.style.setProperty('--sl-menu-shift-x', clamp(b.left, width - b.width) - b.left + 'px');
      box.style.setProperty('--sl-menu-shift-y', clamp(y, height - b.height) - b.top + 'px');
      return;
    }
    const w = box.offsetWidth;
    const h = box.offsetHeight;
    let side = trigger.dataset.slPlacement || 'top';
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
    box.style.left = clamp(x, width - w) + 'px';
    box.style.top = clamp(y, height - h) + 'px';
  }

  function dismissFloats(except) {
    for (const [btn, box] of floating) {
      if (btn === except || box.contains(except)) continue;
      setOpen(btn, false);
    }
  }

  function showFloat(trigger) {
    const type = trigger.dataset.slToggle;
    if (type === 'dropdown') {
      const menu = targets(trigger)[0] || trigger.parentElement.querySelector('.sl-dropdown-menu');
      if (!menu) return;
      dismissFloats(trigger);
      trigger.setAttribute('aria-expanded', true);
      menu.classList.add('sl-show');
      floating.set(trigger, menu);
      position(trigger, menu);
      return;
    }
    const { slTitle, slContent, slCustomClass } = trigger.dataset;
    const title = slTitle || trigger.title;
    if (!title && !slContent) return;
    if (trigger.title) {
      trigger.dataset.slTitle = title;
      trigger.removeAttribute('title');
    }
    dismissFloats(trigger);
    const box = document.createElement('div');
    box.id = 'sl-hint-' + ++serial;
    box.className = 'sl-' + type + (slCustomClass ? ' ' + slCustomClass : '');
    box.setAttribute('role', 'tooltip');
    const add = (kind, text) => {
      const line = document.createElement('div');
      line.className = 'sl-' + type + '-' + kind;
      line.textContent = text;
      box.append(line);
    };
    if (type === 'popover') {
      if (title) add('header', title);
      if (slContent) add('body', slContent);
      trigger.setAttribute('aria-expanded', true);
    } else add('inner', title);
    const ids = trigger.getAttribute('aria-describedby') || '';
    trigger.setAttribute('aria-describedby', (ids + ' ' + box.id).trim());
    // A native popover can escape clipping ancestors, including open dialogs.
    if (box.showPopover) box.popover = 'manual';
    (trigger.closest('dialog[open], [data-sl-theme]') || document.body).append(box);
    box.showPopover?.();
    floating.set(trigger, box);
    position(trigger, box);
  }

  function hideFloat(trigger) {
    const box = floating.get(trigger);
    if (!box) return;
    if (box.matches('.sl-dropdown-menu')) {
      box.classList.remove('sl-show');
    } else {
      box.remove();
      const ids = (trigger.getAttribute('aria-describedby') || '').split(' ').filter(id => id !== box.id);
      if (ids.length) trigger.setAttribute('aria-describedby', ids.join(' '));
      else trigger.removeAttribute('aria-describedby');
    }
    if (trigger.dataset.slToggle !== 'tooltip') trigger.setAttribute('aria-expanded', false);
    floating.delete(trigger);
  }

  function scheduleToast(el) {
    clearTimeout(timers.get(el));
    if (el.dataset.slAutohide !== 'false' && el.classList.contains('sl-show') && !el.matches(':focus-within, :hover')) {
      timers.set(el, setTimeout(() => setOpen(el, false), Number(el.dataset.slDelay) || 5000));
    }
  }

  function isOpen(el) {
    if (el.matches(dialogSelector)) return el.open;
    if (el.matches(menuSelector + ', ' + hintSelector)) return floating.has(el);
    if (el.matches('[data-sl-toggle="button"], ' + tabSelector)) return el.classList.contains('sl-active');
    if (el.matches('.sl-alert')) return !el.hidden && el.isConnected;
    return el.classList.contains('sl-show');
  }

  // The data API and programmatic API share transitions and lifecycle events.
  function setOpen(el, open, trigger = null) {
    if (!el) return;
    if (el.matches(tabSelector)) return open && selectTab(el);
    if (el.matches('.sl-toast') && open && isOpen(el)) return scheduleToast(el);
    if (isOpen(el) === open || !emit(el, open ? 'show' : 'hide', trigger)) return;
    if (el.matches('.sl-collapse')) return collapse(el, open, trigger);
    if (el.matches(dialogSelector)) {
      if (open) {
        if (el.hasAttribute('data-sl-docked')) return;
        if (el.dataset.slBackdrop === 'false' && el.dataset.slScroll === 'true') el.show();
        else el.showModal();
      } else {
        el.close();
        return; // The native close event also covers forms with method="dialog".
      }
    } else if (el.matches(menuSelector + ', ' + hintSelector)) {
      if (open) showFloat(el);
      else hideFloat(el);
    } else if (el.matches('[data-sl-toggle="button"]')) {
      el.classList.toggle('sl-active', open);
      el.setAttribute('aria-pressed', open);
    } else if (el.matches('.sl-alert') && !open) {
      emit(el, 'hidden', trigger);
      el.remove();
      return;
    } else {
      el.classList.toggle('sl-show', open);
      if (el.matches('.sl-toast')) scheduleToast(el);
    }
    emit(el, open ? 'shown' : 'hidden', trigger);
  }

  function switchOpen(el, trigger) {
    if (el) setOpen(el, !isOpen(el), trigger);
  }

  function slides(el) {
    return all('.sl-carousel-item', el).filter(slide => slide.closest('.sl-carousel') === el);
  }

  function indicate(el, index) {
    for (const btn of all('[data-sl-slide-to]', el)) {
      const selected = Number(btn.dataset.slSlideTo) === index;
      btn.classList.toggle('sl-active', selected);
      if (selected) btn.setAttribute('aria-current', true);
      else btn.removeAttribute('aria-current');
    }
  }

  function cycle(el) {
    clearTimeout(timers.get(el));
    if (el.dataset.slRide !== 'carousel' || reduced.matches || el.matches(':focus-within, :hover')) return;
    const active = el.querySelector('.sl-carousel-item.sl-active');
    const interval = Number(active?.dataset.slInterval || el.dataset.slInterval || 5000);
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
    const from = items.findIndex(item => item.classList.contains('sl-active'));
    if (from < 0) return;
    const prev = to === 'prev' || Number(to) < from;
    const move = to === 'prev' || to === 'next';
    let index = move ? from + (prev ? -1 : 1) : Number(to);
    if (move && el.dataset.slWrap !== 'false') index = (items.length + index) % items.length;
    if (!items[index] || index === from || !emit(el, 'slide', trigger, { from, to: index })) return;
    clearTimeout(timers.get(el));
    const a = items[from];
    const b = items[index];
    const entering = prev ? 'sl-carousel-item-prev' : 'sl-carousel-item-next';
    const finish = () => {
      a.classList.remove('sl-active');
      b.classList.remove(entering);
      b.classList.add('sl-active');
      animations.delete(el);
      indicate(el, index);
      emit(el, 'slid', trigger, { from, to: index });
      cycle(el);
    };
    if (!b.animate || reduced.matches) return finish();
    const fade = el.classList.contains('sl-carousel-fade');
    const motion = { duration: 360, easing: 'ease-in-out' };
    const direction = (prev !== rtl(el)) ? -100 : 100;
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
    const y = (page ? 0 : el.getBoundingClientRect().top) + (Number(el.dataset.slOffset) || 10);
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
      link.classList.toggle('sl-active', link === active);
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    if (active) emit(el, 'activate', active);
  }

  function dock() {
    for (const panel of all('dialog.sl-offcanvas')) {
      const inline = getComputedStyle(panel).getPropertyValue('--sl-docked').trim() === '1';
      if (inline && panel.open) panel.close();
      panel.toggleAttribute('data-sl-docked', inline);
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
      for (const container of all('[data-sl-spy="scroll"]')) spy(container);
    });
  }

  function refresh() {
    syncCollapse();
    dock();
    const groups = new Set(all(tabSelector).map(tab => tab.closest(groupSelector)).filter(Boolean));
    for (const group of groups) {
      const tabs = tabsFor(group).filter(tab => !disabled(tab));
      const active = tabs.find(tab => tab.classList.contains('sl-active')) || tabs[0];
      if (active) selectTab(active, true);
    }
    for (const el of all('.sl-carousel')) {
      const items = slides(el);
      if (items.length === 0) continue;
      const index = Math.max(0, items.findIndex(item => item.classList.contains('sl-active')));
      items[index].classList.add('sl-active');
      indicate(el, index);
      cycle(el);
    }
    for (const toast of all('.sl-toast.sl-show')) scheduleToast(toast);
    for (const form of all('form.sl-needs-validation')) form.noValidate = true;
    scheduleLayout();
  }

  document.addEventListener('click', event => {
    const at = event.target;
    for (const [btn, box] of floating) {
      if (btn.contains(at)) continue;
      const inside = box.contains(at);
      if (box.matches('.sl-dropdown-menu')) {
        const mode = btn.dataset.slAutoClose;
        if (mode === 'false' || mode === (inside ? 'outside' : 'inside')) continue;
        if (inside && !at.closest('.sl-dropdown-item')) continue;
      } else if (inside) continue;
      setOpen(btn, false, at);
    }
    if (at.matches(dialogSelector) && at.dataset.slBackdrop !== 'static') {
      const rect = at.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) setOpen(at, false);
    }

    const btn = at.closest('[data-sl-toggle], [data-sl-dismiss], [data-sl-slide], [data-sl-slide-to]');
    if (!btn || event.defaultPrevented) return;
    if (btn.dataset.slToggle === "tooltip" || (btn.dataset.slToggle === "popover" && btn.dataset.slTrigger === "focus")) return;
    event.preventDefault();
    if (disabled(btn)) return;
    const { slToggle, slDismiss, slSlide, slSlideTo } = btn.dataset;
    const items = targets(btn);
    if (slDismiss) {
      const panel = items[0] || btn.closest('.sl-' + CSS.escape(slDismiss));
      setOpen(panel, false, btn);
    } else if (slSlide || slSlideTo) {
      slide(items[0] || btn.closest('.sl-carousel'), slSlide || slSlideTo, btn);
    } else if (btn.matches(tabSelector)) {
      selectTab(btn);
    } else if (slToggle === 'button' || slToggle === 'dropdown' || slToggle === 'popover') {
      switchOpen(btn, btn);
    } else if (slToggle === 'toast') {
      setOpen(items[0], true, btn);
    } else if (['collapse', 'offcanvas', 'modal'].includes(slToggle)) {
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
    if (event.target.dataset.slKeyboard !== 'false') setOpen(event.target, false);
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
    if (at.matches('input, textarea, select, [contenteditable]')) return;
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(key)) return;
    const tab = at.closest(tabSelector);
    const menu = at.closest('.sl-dropdown-menu');
    const opener = at.closest(menuSelector) || (menu && Array.from(floating.keys()).find(btn => floating.get(btn) === menu));
    const carousel = at.closest('.sl-carousel');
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
      const options = all('.sl-dropdown-item', box).filter(item => !disabled(item) && item.getClientRects().length);
      nextItem(options, at.closest('.sl-dropdown-item'), key)?.focus();
    } else if (carousel && horizontal && carousel.dataset.slKeyboard !== 'false') {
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
        if (hint.dataset.slToggle === 'tooltip') {
          if (entering || !hint.matches(focus ? ':hover' : ':focus-within')) setOpen(hint, entering, hint);
        } else if (focus && hint.dataset.slTrigger === 'focus') {
          setOpen(hint, entering, hint);
        }
      }
      if (name === 'focusout') {
        for (const [btn, box] of floating) {
          if (box.matches('.sl-dropdown-menu') && !within(btn) && !within(box) && btn.dataset.slAutoClose !== 'false') {
            setOpen(btn, false);
          }
        }
      }
      const timed = at.closest('.sl-toast, .sl-carousel');
      if (timed && !within(timed)) {
        clearTimeout(timers.get(timed));
        if (!entering) requestAnimationFrame(() => timed.matches('.sl-toast') ? scheduleToast(timed) : cycle(timed));
      }
    });
  }

  let swipe;
  document.addEventListener('pointerdown', event => {
    const el = event.target.closest('.sl-carousel');
    swipe = el && event.pointerType !== 'mouse' && el.dataset.slTouch !== 'false'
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
    if (!form.matches('form.sl-needs-validation') || event.submitter?.formNoValidate) return;
    form.classList.add('sl-was-validated');
    if (!form.checkValidity()) {
      event.preventDefault();
      form.querySelector(':is(input, textarea, select):invalid')?.focus();
    }
  }, true);
  document.addEventListener('reset', event => {
    if (event.target.matches('form.sl-needs-validation')) event.target.classList.remove('sl-was-validated');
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
