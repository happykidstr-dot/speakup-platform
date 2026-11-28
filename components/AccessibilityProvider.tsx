'use client';
import React, { useEffect } from 'react';
import { useAccessibility } from '../hooks/useAccessibility';
import { useTTS, TTSLocale } from '../hooks/useTTS';
import { useSTT } from '../hooks/useSTT';
import { AccessibilityToolbar } from './AccessibilityToolbar';
import { useLanguage } from '../contexts/LanguageContext';

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLanguage();
  const a11y = useAccessibility();
  const tts = useTTS({ defaultRate: a11y.ttsSpeed });
  const stt = useSTT();

  // Dynamically map ISO 639-1 locale to partner languages
  const lang = (['en', 'pl', 'ro', 'cs', 'et'].includes(locale) ? locale : 'en') as TTSLocale;

  /* ── Font size scaling (16px baseline = 1.0x) ── */
  useEffect(() => {
    const scale = a11y.fontSize / 16;
    document.documentElement.style.setProperty('--a11y-font-scale', String(scale));
    document.documentElement.style.setProperty('--a11y-font-size', `${a11y.fontSize}px`);
  }, [a11y.fontSize]);

  /* ── Spacing styles ── */
  useEffect(() => {
    document.documentElement.style.setProperty('--a11y-line-height', String(a11y.lineSpacing));
    document.documentElement.style.setProperty('--a11y-letter-spacing', `${a11y.letterSpacing}px`);
    document.documentElement.style.setProperty('--a11y-word-spacing', `${a11y.wordSpacing}px`);
  }, [a11y.lineSpacing, a11y.letterSpacing, a11y.wordSpacing]);

  /* ── Insert STT voice transcript into focused input/textarea when active ── */
  useEffect(() => {
    if (!stt.transcript) return;
    const active = document.activeElement as HTMLInputElement | HTMLTextAreaElement | null;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA') && !active.readOnly && !active.disabled) {
      const nativeSetter = Object.getOwnPropertyDescriptor(
        active.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype,
        'value'
      )?.set;
      const nextVal = active.value ? `${active.value} ${stt.transcript}`.trim() : stt.transcript;
      if (nativeSetter) {
        nativeSetter.call(active, nextVal);
        active.dispatchEvent(new Event('input', { bubbles: true }));
      }
      stt.resetTranscript();
    }
  }, [stt, stt.transcript]);

  const wrappedTTS = {
    ...tts,
    speak: (text: string) => tts.speak(text, lang),
    speakSelection: () => tts.speakSelection(lang),
  };

  return (
    <>
      {/* Hidden SVG Colour-Vision Deficiency Filter Matrices (WCAG / Daltonism Support) */}
      <svg aria-hidden="true" focusable="false" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <defs>
          <filter id="protanopia-filter">
            <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0  0.558, 0.442, 0, 0, 0  0, 0.242, 0.758, 0, 0  0, 0, 0, 1, 0" />
          </filter>
          <filter id="deuteranopia-filter">
            <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0  0.7, 0.3, 0, 0, 0  0, 0.3, 0.7, 0, 0  0, 0, 0, 1, 0" />
          </filter>
          <filter id="tritanopia-filter">
            <feColorMatrix type="matrix" values="0.95, 0.05, 0, 0, 0  0, 0.433, 0.567, 0, 0  0, 0.475, 0.525, 0, 0  0, 0, 0, 1, 0" />
          </filter>
        </defs>
      </svg>

      <style>{`
        :root {
          --a11y-font-scale: 1;
          --a11y-font-size: 16px;
        }
        body p, body li, body td, body th, body label, body input, body textarea,
        body button, body select {
          line-height: var(--a11y-line-height, inherit);
          letter-spacing: var(--a11y-letter-spacing, normal);
          word-spacing: var(--a11y-word-spacing, normal);
        }
      `}</style>

      {/* Unique wrapper ID so #main-content belongs strictly to each page's <main> landmark */}
      <div
        id="a11y-viewport-root"
        style={a11y.containerStyle}
        {...a11y.containerDataAttrs('en')}
      >
        {children}
      </div>

      <AccessibilityToolbar
        lang={lang}
        tts={wrappedTTS}
        stt={stt}
        {...a11y}
      />
    </>
  );
}
