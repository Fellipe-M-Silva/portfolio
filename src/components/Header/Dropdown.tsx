import { useState, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';
import { CaretDown } from 'phosphor-react';
import './Dropdown.css';

export interface DropdownOption<T> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
}

export interface DropdownProps<T extends string> {
  id: string;
  triggerIcon: ReactNode;
  triggerClassName?: string;
  options: DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
}

export function Dropdown<T extends string>({
  id,
  triggerIcon,
  triggerClassName = 'btn secondary',
  options,
  value,
  onChange,
  ariaLabel,
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 150);
  };

  const handleSelect = (selectedValue: T) => {
    onChange(selectedValue);
    handleClose();
  };

  const updateIndicator = (target: HTMLElement | null) => {
    if (!menuRef.current || !target) {
      return;
    }

    menuRef.current.style.setProperty('--indicator-top', `${target.offsetTop}px`);
    menuRef.current.style.setProperty('--indicator-height', `${target.offsetHeight}px`);
  };

  useEffect(() => {
    if (!isOpen || !menuRef.current) {
      return;
    }

    const activeOption = menuRef.current.querySelector<HTMLElement>('.dropdown-option.active');
    const fallbackOption = menuRef.current.querySelector<HTMLElement>('.dropdown-option');
    updateIndicator(activeOption || fallbackOption);
  }, [isOpen, value]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        handleClose();
      }
    };

    if (isOpen && !isClosing) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, isClosing]);

  // Handle ESC key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen && !isClosing) {
        handleClose();
        buttonRef.current?.focus();
      }
    };

    if (isOpen && !isClosing) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, isClosing]);

  return (
    <div className="dropdown-container">
      <button
        ref={buttonRef}
        id={`${id}-trigger`}
        className={triggerClassName}
        onClick={() => {
          if (isOpen) {
            handleClose();
          } else {
            setIsOpen(true);
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-menu`}
      >
        <span className="dropdown-trigger-icon">{triggerIcon}</span>
        <CaretDown size={16} weight="bold" className={`dropdown-caret ${isOpen ? 'open' : ''}`} />
      </button>

      <div
        ref={menuRef}
        id={`${id}-menu`}
        className={`dropdown-menu ${!isOpen && !isClosing ? 'hidden' : ''}`}
        role="listbox"
        aria-label={ariaLabel}
        onMouseLeave={() => {
          if (!menuRef.current) {
            return;
          }
          const activeOption = menuRef.current.querySelector<HTMLElement>('.dropdown-option.active');
          const fallbackOption = menuRef.current.querySelector<HTMLElement>('.dropdown-option');
          updateIndicator(activeOption || fallbackOption);
        }}
      >
        {options.map((option) => (
          <button
            key={option.value}
            className={`dropdown-option ${value === option.value ? 'active' : ''}`}
            onClick={() => handleSelect(option.value)}
            onMouseEnter={(event) => updateIndicator(event.currentTarget)}
            role="option"
            aria-selected={value === option.value}
          >
            {option.icon && <span className="dropdown-icon">{option.icon}</span>}
            <span className="dropdown-label">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
