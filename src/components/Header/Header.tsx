import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import { Moon, Sun, Globe, Monitor, Phone } from 'phosphor-react';
import { Dropdown } from './Dropdown';
import type { DropdownOption } from './Dropdown';
import './Header.css';

type Theme = 'light' | 'dark' | 'system';
type DeviceType = 'desktop' | 'mobile';

function detectDeviceType(): DeviceType {
  const userAgent = navigator.userAgent.toLowerCase();
  const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
  return isMobile ? 'mobile' : 'desktop';
}

export function Header() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as Theme) || 'system';
  });
  const [language, setLanguage] = useState(() => i18n.language || 'pt');
  const [deviceType, setDeviceType] = useState<DeviceType>('desktop');

  const updateNavIndicator = (target: HTMLElement | null, mode: 'underline' | 'hover') => {
    if (!navRef.current || !target) {
      return;
    }

    const hoverPadding = 4;
    const underlineInset = 8;

    if (mode === 'hover') {
      navRef.current.style.setProperty('--nav-indicator-left', `${target.offsetLeft - hoverPadding}px`);
      navRef.current.style.setProperty('--nav-indicator-top', `${target.offsetTop - hoverPadding}px`);
      navRef.current.style.setProperty('--nav-indicator-width', `${target.offsetWidth + hoverPadding * 2}px`);
      navRef.current.style.setProperty('--nav-indicator-height', `${target.offsetHeight + hoverPadding * 2}px`);
      navRef.current.style.setProperty('--nav-indicator-radius', '0.25rem');
      navRef.current.style.setProperty('--nav-indicator-bg', 'var(--bg-color-alt-hover)');
      return;
    }

    navRef.current.style.setProperty('--nav-indicator-left', `${target.offsetLeft + underlineInset}px`);
    navRef.current.style.setProperty('--nav-indicator-top', `${target.offsetTop + target.offsetHeight - 2}px`);
    navRef.current.style.setProperty('--nav-indicator-width', `${Math.max(0, target.offsetWidth - underlineInset * 2)}px`);
    navRef.current.style.setProperty('--nav-indicator-height', '2px');
    navRef.current.style.setProperty('--nav-indicator-radius', '1px');
    navRef.current.style.setProperty('--nav-indicator-bg', 'var(--text-color-heading)');
  };

  const resetNavIndicator = () => {
    if (!navRef.current) {
      return;
    }

    const activeLink = navRef.current.querySelector<HTMLElement>('.nav-link.active');
    if (activeLink) {
      updateNavIndicator(activeLink, 'underline');
    } else {
      navRef.current.style.setProperty('--nav-indicator-bg', 'transparent');
    }
  };

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
  };

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    i18n.changeLanguage(newLanguage);
    localStorage.setItem('selected-language', newLanguage);
  };

  // Apply saved theme on mount and detect device type
  useEffect(() => {
    applyTheme(theme);
    setDeviceType(detectDeviceType());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    resetNavIndicator();
  }, [location.pathname]);

  const systemIcon = deviceType === 'mobile' ? <Phone size={14} weight="bold" /> : <Monitor size={14} weight="bold" />;

  const themeOptions: DropdownOption<Theme>[] = [
    { value: 'light', label: t('theme.light'), icon: <Sun size={14} weight="bold" /> },
    { value: 'dark', label: t('theme.dark'), icon: <Moon size={14} weight="bold" /> },
    { value: 'system', label: t('theme.system'), icon: systemIcon },
  ];

  const languageOptions: DropdownOption<string>[] = [
    { value: 'pt', label: 'Português' },
    { value: 'en', label: 'English' },
  ];

  const systemTriggerIcon = deviceType === 'mobile' ? <Phone size={16} weight="bold" /> : <Monitor size={18} weight="bold" />;
  const themeIcon = theme === 'light' ? <Sun size={18} weight="bold" /> : theme === 'dark' ? <Moon size={18} weight="bold" /> : systemTriggerIcon;

  return (
    <header className="page-header">
      <div className="wrapper">
        <h1 className="header-name">Fellipe Mayan</h1>
        <nav
          ref={navRef}
          onMouseLeave={() => {
            resetNavIndicator();
          }}
          onBlurCapture={(event) => {
            const nextTarget = event.relatedTarget as Node | null;
            if (!nextTarget || !navRef.current?.contains(nextTarget)) {
              resetNavIndicator();
            }
          }}
        >
          <NavLink
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
            to="/"
            onMouseEnter={(event) => updateNavIndicator(event.currentTarget, 'hover')}
            onFocus={(event) => updateNavIndicator(event.currentTarget, 'hover')}
          >
            {t('nav.inicio')}
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
            to="/sobre"
            onMouseEnter={(event) => updateNavIndicator(event.currentTarget, 'hover')}
            onFocus={(event) => updateNavIndicator(event.currentTarget, 'hover')}
          >
            {t('nav.sobre')}
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
            to="/projetos"
            onMouseEnter={(event) => updateNavIndicator(event.currentTarget, 'hover')}
            onFocus={(event) => updateNavIndicator(event.currentTarget, 'hover')}
          >
            {t('nav.projetos')}
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
            to="/contato"
            onMouseEnter={(event) => updateNavIndicator(event.currentTarget, 'hover')}
            onFocus={(event) => updateNavIndicator(event.currentTarget, 'hover')}
          >
            {t('nav.contato')}
          </NavLink>
        </nav>

        <div className="header-controls">
          <Dropdown
            id="theme"
            triggerIcon={themeIcon}
            triggerClassName="btn secondary"
            options={themeOptions}
            value={theme}
            onChange={handleThemeChange}
            ariaLabel={t('theme.label') || 'Tema'}
          />
          <Dropdown
            id="language"
            triggerIcon={<Globe size={18} weight="bold" />}
            triggerClassName="btn secondary"
            options={languageOptions}
            value={language}
            onChange={handleLanguageChange}
            ariaLabel={t('language.label') || 'Idioma'}
          />
        </div>
      </div>
    </header>
  );
}