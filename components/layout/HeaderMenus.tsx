"use client";

import { ChevronDown } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const OPEN_DELAY_MS = 90; // long enough to cross a neighbouring item on the way into the panel
const CROSS_DELAY_MS = 350; // top bar menus open below the main row, so the pointer has to cross it
const CLOSE_DELAY_MS = 200;

type Toggle = (id: string, trigger: HTMLButtonElement, mouse: boolean) => void;
const MenuContext = createContext<{ active: string | null; toggle: Toggle; close: () => void }>({
  active: null,
  toggle: () => {},
  close: () => {},
});

export const useHeaderMenus = () => useContext(MenuContext);

/**
 * The header, and the one full-width white sheet that all of its menus share. Moving between
 * menus swaps the content and glides the sheet to the new height instead of closing and reopening.
 */
export default function HeaderMenus({ children, className }: { children: React.ReactNode; className: string }) {
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pending = useRef<string | null>(undefined);
  const [active, setActive] = useState<string | null>(null);
  const [height, setHeight] = useState(0);
  const isOpen = active !== null;

  const cancel = () => {
    clearTimeout(timer.current);
    pending.current = undefined;
  };
  const change = (next: string | null) => {
    cancel();
    setActive(next);
  };
  const schedule = (next: string | null, delay: number, button?: HTMLButtonElement) => {
    if (pending.current === next) return;
    cancel();
    pending.current = next;
    timer.current = setTimeout(() => {
      if (button) trigger.current = button;
      change(next);
    }, delay);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!isOpen) return;
    const close = () => {
      clearTimeout(timer.current);
      pending.current = undefined;
      setActive(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (header.current?.contains(document.activeElement)) trigger.current?.focus();
      close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  // The sheet follows the open panel, including while its content changes.
  useEffect(() => {
    const panel = active && document.getElementById(`menu-${active}`);
    if (!panel) return;
    const observer = new ResizeObserver(() => setHeight(panel.offsetHeight));
    observer.observe(panel);
    return () => observer.disconnect();
  }, [active]);

  const onPointerOver = (event: React.PointerEvent) => {
    // Search holds typed text, so only a click or Escape closes it.
    if (event.pointerType !== "mouse" || active === "search") return;
    const target = event.target as Element;
    const button = target.closest<HTMLButtonElement>("[data-menu-hover]");
    if (button) {
      const id = button.dataset.menuHover!;
      if (id === active) return cancel();
      const crossing = isOpen && trigger.current?.closest("[data-top-bar]") && !button.closest("[data-top-bar]");
      schedule(id, crossing ? CROSS_DELAY_MS : OPEN_DELAY_MS, button);
    } else if (!isOpen || target.closest(".mega-panel")) cancel();
    else schedule(null, CROSS_DELAY_MS);
  };

  const toggle: Toggle = (id, button, mouse) => {
    trigger.current = button;
    // Hover already opened it for mouse users; a click shouldn't shut it again.
    change(active === id && !(mouse && button.dataset.menuHover) ? null : id);
  };

  return (
    <MenuContext value={{ active, toggle, close: () => change(null) }}>
      <header
        ref={header}
        className={className}
        onPointerOver={onPointerOver}
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse") return;
          if (isOpen && active !== "search") schedule(null, CLOSE_DELAY_MS);
          else cancel();
        }}
        onClick={(event) => (event.target as Element).closest("a") && change(null)}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) change(null);
        }}
      >
        <div aria-hidden data-open={isOpen} className="mega-backdrop" />
        <div aria-hidden data-open={isOpen} className="mega-sheet" style={{ height }} />
        {children}
      </header>
    </MenuContext>
  );
}

type TriggerProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
  /** Click only, for menus that move focus when they open. */
  clickOnly?: boolean;
  chevron?: boolean;
  label?: string;
};

export function MenuTrigger({ id, children, className = "", clickOnly = false, chevron = true, label }: TriggerProps) {
  const { active, toggle } = useHeaderMenus();
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={active === id}
      aria-controls={`menu-${id}`}
      data-menu-hover={clickOnly ? undefined : id}
      onClick={(event) => toggle(id, event.currentTarget, (event.nativeEvent as PointerEvent).pointerType === "mouse")}
      className={`group/trigger inline-flex items-center whitespace-nowrap transition-colors duration-200 ${className}`}
    >
      {children}
      {chevron && (
        <ChevronDown
          aria-hidden
          strokeWidth={2.2}
          className="size-[1em] shrink-0 transition-transform duration-300 ease-swift group-aria-expanded/trigger:-rotate-180"
        />
      )}
    </button>
  );
}

/** Keep this right after its trigger, so the Tab key moves from one into the other. */
export function MenuPanel({ id, children }: { id: string; children: React.ReactNode }) {
  const { active } = useHeaderMenus();
  const open = active === id;
  return (
    <div id={`menu-${id}`} inert={!open} data-open={open} className="mega-panel text-navy">
      {children}
    </div>
  );
}
