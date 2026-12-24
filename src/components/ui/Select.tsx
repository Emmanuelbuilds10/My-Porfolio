"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  /** Match the smaller admin form fields. */
  compact?: boolean;
  /** Width / layout classes for the wrapper, e.g. `w-[150px]` or `flex-1`. */
  className?: string;
  disabled?: boolean;
  required?: boolean;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}

/**
 * Site-styled dropdown. Replaces the browser's native select so the closed
 * control and the menu use the same dark surfaces, borders, radius and violet
 * states as the rest of the site. Supports mouse, touch, keyboard and a hidden
 * input so Server Action forms still receive the selected value.
 */
export function Select({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  compact = false,
  className,
  disabled = false,
  required = false,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: SelectProps) {
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const optionId = (index: number) => `${baseId}-option-${index}`;

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectedOption = options.find((option) => option.value === value);
  const isPlaceholder = !selectedOption || selectedOption.value === "";
  const displayLabel = selectedOption ? selectedOption.label : placeholder;

  function firstEnabledIndex() {
    return options.findIndex((option) => !option.disabled);
  }

  function openMenu() {
    if (disabled) return;
    const current = options.findIndex((option) => option.value === value && !option.disabled);
    setActiveIndex(current >= 0 ? current : Math.max(firstEnabledIndex(), 0));
    const trigger = triggerRef.current;
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      setDropUp(spaceBelow < 260 && spaceAbove > spaceBelow);
    }
    setOpen(true);
  }

  function closeMenu() {
    setOpen(false);
  }

  function choose(option: SelectOption) {
    if (option.disabled) return;
    onChange(option.value);
    closeMenu();
    triggerRef.current?.focus();
  }

  function chooseActive() {
    const option = options[activeIndex];
    if (option && !option.disabled) choose(option);
  }

  function moveActive(from: number, direction: 1 | -1) {
    if (options.length === 0) return;
    let index = from;
    for (let step = 0; step < options.length; step++) {
      index = (index + direction + options.length) % options.length;
      if (!options[index].disabled) {
        setActiveIndex(index);
        return;
      }
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (!open) {
      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "Enter" ||
        event.key === " " ||
        event.key === "Home" ||
        event.key === "End"
      ) {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveActive(activeIndex, 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        moveActive(activeIndex, -1);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(Math.max(firstEnabledIndex(), 0));
        break;
      case "End": {
        event.preventDefault();
        for (let index = options.length - 1; index >= 0; index--) {
          if (!options[index].disabled) {
            setActiveIndex(index);
            break;
          }
        }
        break;
      }
      case "Enter":
      case " ":
        event.preventDefault();
        chooseActive();
        break;
      case "Escape":
        event.preventDefault();
        closeMenu();
        break;
      case "Tab":
        closeMenu();
        break;
    }
  }

  // Close when clicking anywhere outside the dropdown.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the active option visible while navigating with the keyboard.
  useEffect(() => {
    if (!open) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  return (
    <div ref={rootRef} className={cn("relative w-full", className)}>
      {name ? <input type="hidden" name={name} value={value} /> : null}

      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        id={id}
        disabled={disabled}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={open && activeIndex >= 0 ? optionId(activeIndex) : undefined}
        aria-label={ariaLabel}
        aria-invalid={ariaInvalid || undefined}
        aria-describedby={ariaDescribedBy}
        aria-required={required || undefined}
        title={displayLabel}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-button border bg-well text-left text-sm text-fg",
          "transition-colors duration-200 ease-out-soft",
          "hover:border-accent/60 focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger",
          compact ? "min-h-10 px-3 py-2" : "h-11 px-4",
          ariaInvalid ? "border-danger" : "border-line-strong",
        )}
      >
        <span className={cn("min-w-0 flex-1 truncate", isPlaceholder ? "text-faint" : "text-fg")}>
          {displayLabel}
        </span>
        <ChevronDown
          aria-hidden
          className={cn(
            "size-4 shrink-0 text-faint transition-transform duration-200",
            open && "rotate-180 text-accent-text",
          )}
        />
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          style={{ zIndex: 70 }}
          className={cn(
            "animate-field-in absolute left-0 max-h-64 w-full overflow-y-auto rounded-card border border-line-strong bg-panel p-1.5 shadow-raised",
            dropUp ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          {options.length === 0 ? (
            <li className="px-3 py-2 text-sm text-faint">No options</li>
          ) : (
            options.map((option, index) => {
              const selected = option.value === value;
              const active = index === activeIndex;
              return (
                <li
                  key={`${option.value}-${index}`}
                  ref={(node) => {
                    optionRefs.current[index] = node;
                  }}
                  id={optionId(index)}
                  role="option"
                  aria-selected={selected}
                  aria-disabled={option.disabled || undefined}
                  onPointerDown={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    choose(option);
                  }}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                  }}
                  onMouseEnter={() => {
                    if (!option.disabled) setActiveIndex(index);
                  }}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-2 rounded-button px-3 py-2.5 text-left text-sm leading-5 transition-colors duration-150",
                    option.disabled
                      ? "cursor-not-allowed text-faint/50"
                      : active
                        ? "bg-accent-soft text-fg"
                        : selected
                          ? "text-accent-text"
                          : "text-body",
                  )}
                >
                  <span className={cn("min-w-0", selected && "font-medium")}>{option.label}</span>
                  {selected ? <Check aria-hidden className="size-4 shrink-0 text-accent-text" /> : null}
                </li>
              );
            })
          )}
        </ul>
      ) : null}
    </div>
  );
}
