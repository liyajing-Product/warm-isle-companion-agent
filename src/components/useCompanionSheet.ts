import { useCallback, useEffect, useRef, useState, type PointerEvent, type MouseEvent, type RefObject } from 'react';

const COLLAPSED = 0.64;
const DRAG_THRESHOLD = 7;

type Gesture = {
  startY: number;
  startX: number;
  origin: number;
  viewportHeight: number;
  offset: number;
  moved: boolean;
};

export function useCompanionSheet(open: boolean, body: RefObject<HTMLDivElement | null>) {
  const overlay = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const [expanded, setExpanded] = useState(false);
  const [height, setHeight] = useState<number | null>(null);

  function begin(clientX: number, clientY: number): Gesture | null {
    const viewportHeight = overlay.current?.getBoundingClientRect().height;
    if (!viewportHeight) return null;
    return { startY: clientY, startX: clientX, origin: expanded ? 1 : COLLAPSED, viewportHeight, offset: 0, moved: false };
  }

  const move = useCallback((drag: Gesture, clientY: number) => {
    drag.offset = drag.startY - clientY;
    if (!drag.moved && Math.abs(drag.offset) < DRAG_THRESHOLD) return;
    drag.moved = true;
    setHeight(Math.max(COLLAPSED, Math.min(1, drag.origin + drag.offset / drag.viewportHeight)));
  }, []);

  const finish = useCallback((drag: Gesture, cancelled = false) => {
    if (drag.moved && !cancelled) {
      const snap = Math.min(60, drag.viewportHeight * 0.1);
      if (Math.abs(drag.offset) >= snap) setExpanded(drag.offset > 0);
    }
    setHeight(null);
  }, []);

  // The grab area always controls the sheet. In the body, a swipe only
  // controls it at a scroll boundary so long threads can scroll normally.
  useEffect(() => {
    const element = body.current;
    if (!open || !element) return;
    let drag: Gesture | null = null;
    let ownsGesture = false;

    function start(event: TouchEvent) {
      const target = event.target;
      if (event.touches.length !== 1 || (target instanceof Element && target.closest('button, input, textarea, select, a'))) {
        drag = null;
        return;
      }
      const point = event.touches[0];
      const viewportHeight = overlay.current?.getBoundingClientRect().height;
      ownsGesture = false;
      drag = viewportHeight ? { startY: point.clientY, startX: point.clientX, origin: expanded ? 1 : COLLAPSED, viewportHeight, offset: 0, moved: false } : null;
    }

    function dragBody(event: TouchEvent) {
      if (!drag || !element || event.touches.length !== 1) return;
      const point = event.touches[0];
      const offset = drag.startY - point.clientY;
      if (!ownsGesture) {
        if (Math.abs(offset) < DRAG_THRESHOLD) return;
        const canExpand = !expanded && offset > 0 && element.scrollHeight - element.clientHeight - element.scrollTop <= 2;
        const canCollapse = expanded && offset < 0 && element.scrollTop <= 2;
        if (!event.cancelable || Math.abs(point.clientX - drag.startX) > Math.abs(offset) || !(canExpand || canCollapse)) {
          drag = null;
          return;
        }
        ownsGesture = true;
      }
      if (event.cancelable) event.preventDefault();
      move(drag, point.clientY);
    }

    function end(event: TouchEvent) {
      if (drag && ownsGesture) finish(drag, event.type === 'touchcancel');
      drag = null;
      ownsGesture = false;
    }

    element.addEventListener('touchstart', start, { passive: true });
    element.addEventListener('touchmove', dragBody, { passive: false });
    element.addEventListener('touchend', end);
    element.addEventListener('touchcancel', end);
    return () => {
      element.removeEventListener('touchstart', start);
      element.removeEventListener('touchmove', dragBody);
      element.removeEventListener('touchend', end);
      element.removeEventListener('touchcancel', end);
    };
  }, [body, expanded, finish, move, open]);

  function pointerDown(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const target = event.target;
    if (target instanceof Element && target.closest('button:not(.ai-sheet-grip), a, input')) return;
    suppressClick.current = false;
    gesture.current = begin(event.clientX, event.clientY);
    if (gesture.current) event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pointerMove(event: PointerEvent<HTMLElement>) {
    if (gesture.current && event.currentTarget.hasPointerCapture(event.pointerId)) move(gesture.current, event.clientY);
  }

  function pointerEnd(event: PointerEvent<HTMLElement>) {
    const drag = gesture.current;
    if (!drag) return;
    gesture.current = null;
    suppressClick.current = drag.moved;
    finish(drag, event.type !== 'pointerup');
  }

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail && suppressClick.current) { suppressClick.current = false; return; }
    setExpanded(value => !value);
  }

  function reset() {
    gesture.current = null;
    suppressClick.current = false;
    setHeight(null);
    setExpanded(false);
  }

  return {
    overlay, expanded, height, toggle, reset,
    dragHandlers: { onPointerDown: pointerDown, onPointerMove: pointerMove, onPointerUp: pointerEnd, onPointerCancel: pointerEnd, onLostPointerCapture: pointerEnd },
  };
}
