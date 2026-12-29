"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

type Props = {
  label: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  triggerClassName?: string;
  panelClassName?: string;
  /** Also open on mouse hover. */
  hover?: boolean;
  chevron?: boolean;
};

const CLOSE_DELAY_MS = 140;

/** Button with a floating panel. Style the trigger's open state with the aria-expanded: variant. */
export default function Dropdown({
  label,
  children,
  className = "",
  triggerClassName = "",
  panelClassName = "top-full left-0",
  hover = false,
  chevron = true,
}: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [open, setOpen] = useState(false);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) trigger.current?.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const onHover = (event: React.PointerEvent, next: boolean) => {
    if (!hover || event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    if (next) setOpen(true);
    else closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };

  return (
    <div
      ref={root}
      className={`relative ${className}`}
      onPointerEnter={(event) => onHover(event, true)}
      onPointerLeave={(event) => onHover(event, false)}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={(event) => {
          // A mouse click right after hover-open would otherwise close the menu again.
          const mouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
          setOpen(hover && mouse ? true : !open);
        }}
        className={`group/trigger inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-200 ${triggerClassName}`}
      >
        {label}
        {chevron && (
          <ChevronDown
            aria-hidden
            strokeWidth={2.2}
            className="size-4 shrink-0 transition-transform duration-300 ease-swift group-aria-expanded/trigger:-rotate-180"
          />
        )}
      </button>
      <div
        id={id}
        inert={!open}
        data-open={open}
        onClick={(event) => {
          if ((event.target as Element).closest("a, [data-close]")) setOpen(false);
        }}
        className={`group/panel invisible absolute z-50 translate-y-3 opacity-0 transition-[opacity,translate,visibility] duration-300 ease-swift data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100 ${panelClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
