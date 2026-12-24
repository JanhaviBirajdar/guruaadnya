import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translateTextToMarathi } from '../i18n/marathiDictionary.js';

const STORAGE_KEY = 'guru_aadnya_lang';
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'PRE']);
const TRANSLATABLE_ATTRS = ['placeholder', 'aria-label', 'title'];

// WeakMaps keep original English text/attributes so switching back to EN is lossless & React-safe
const originalTextMap = new WeakMap();
const originalAttrMap = new WeakMap();

const LanguageContext = createContext({
  lang: 'en',
  isMarathi: false,
  setLang: () => {},
  toggleLang: () => {},
});

function shouldSkipElement(el) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return true;
  if (SKIP_TAGS.has(el.tagName)) return true;
  if (el.closest?.('[data-no-translate="true"]')) return true;
  return false;
}

function applyTextNode(node, lang) {
  const parent = node.parentElement;
  if (!parent || shouldSkipElement(parent)) return;

  const currentVal = node.nodeValue || '';
  if (!currentVal.trim()) return;

  if (!originalTextMap.has(node)) {
    originalTextMap.set(node, currentVal);
  }

  const orig = originalTextMap.get(node);
  if (lang === 'en') {
    if (node.nodeValue !== orig) {
      node.nodeValue = orig;
    }
    return;
  }

  const match = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!match) return;
  const [, lead, core, trail] = match;
  const translated = translateTextToMarathi(core);
  if (translated) {
    const nextVal = `${lead}${translated}${trail}`;
    if (node.nodeValue !== nextVal) {
      node.nodeValue = nextVal;
    }
  }
}

function applyElementAttrs(el, lang) {
  if (shouldSkipElement(el)) return;
  let stored = originalAttrMap.get(el);
  for (const attr of TRANSLATABLE_ATTRS) {
    if (!el.hasAttribute(attr)) continue;
    const current = el.getAttribute(attr);
    if (!current || !current.trim()) continue;
    if (!stored) {
      stored = {};
      originalAttrMap.set(el, stored);
    }
    if (!(attr in stored)) {
      stored[attr] = current;
    }
    const orig = stored[attr];
    if (lang === 'en') {
      if (current !== orig) el.setAttribute(attr, orig);
    } else {
      const translated = translateTextToMarathi(orig.trim());
      if (translated && current !== translated) {
        el.setAttribute(attr, translated);
      }
    }
  }
}

function translateSubtree(root, lang) {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    applyTextNode(root, lang);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;

  applyElementAttrs(root, lang);

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let current = walker.nextNode();
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) {
      applyTextNode(current, lang);
    } else if (current.nodeType === Node.ELEMENT_NODE) {
      applyElementAttrs(current, lang);
    }
    current = walker.nextNode();
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'mr' ? 'mr' : 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = useCallback((nextLang) => {
    const valid = nextLang === 'mr' ? 'mr' : 'en';
    setLangState(valid);
    try {
      window.localStorage.setItem(STORAGE_KEY, valid);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'mr' ? 'en' : 'mr');
  }, [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    const root = document.getElementById('root') || document.body;
    let isApplying = false;

    const safeSweep = () => {
      isApplying = true;
      try {
        translateSubtree(root, lang);
      } finally {
        isApplying = false;
      }
    };

    safeSweep();

    if (lang !== 'mr') return undefined;

    // Observe route changes, tabs, API loads, dynamically opened modals, and React text updates
    let scheduled = false;
    const runSweep = () => {
      scheduled = false;
      safeSweep();
    };

    const observer = new MutationObserver((mutations) => {
      if (isApplying) return;
      for (const m of mutations) {
        if (m.type === 'characterData' && m.target?.nodeType === Node.TEXT_NODE) {
          originalTextMap.set(m.target, m.target.nodeValue || '');
        }
      }
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(runSweep);
      }
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, [lang]);

  const value = useMemo(
    () => ({ lang, isMarathi: lang === 'mr', setLang, toggleLang }),
    [lang, setLang, toggleLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
