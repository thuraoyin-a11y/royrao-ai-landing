import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const zh = i18n.language.startsWith('zh');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    if (window.location.hash === '#contact') {
      requestAnimationFrame(() => document.getElementById('contact')?.scrollIntoView());
    }
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleLang = () => {
    const next = zh ? 'en' : 'zh';
    i18n.changeLanguage(next);
    document.documentElement.lang = next;
  };

  const scrollToContact = () => {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    document.getElementById('contact')?.scrollIntoView({ behavior });
  };

  return (
    <nav
      aria-label={zh ? '主导航' : 'Main navigation'}
      className={'fixed inset-x-0 top-0 z-50 transition-colors duration-300 ' +
        (scrolled ? 'bg-white/95 shadow-sm backdrop-blur-lg' : 'bg-white/65 backdrop-blur-sm')}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-4">
        <a href="/" className="flex min-w-0 items-center">
          <img
            src={zh ? '/logo-cn.png' : '/logo-en.png'}
            alt="Roy Rao AI"
            className="h-8 max-w-[28vw] object-contain object-left sm:h-10"
            loading="eager"
            onError={(e) => { e.currentTarget.src = '/logo-en.png'; }}
          />
        </a>
        <div className="flex shrink-0 items-center gap-3 text-xs font-medium sm:gap-7 sm:text-sm">
          <a href={zh ? '/folio/' : '/folio/?lang=en'}
             className="whitespace-nowrap text-[#1c47a5] transition-colors hover:text-[#2563eb]">
            {zh ? '一对一辅导' : 'Tutoring'}
          </a>
          <button onClick={toggleLang} aria-label="Toggle language"
                  className="tracking-wide text-[#111111] transition-opacity hover:opacity-70">
            {zh ? t('lang.en') : t('lang.zh')}
          </button>
          <button onClick={scrollToContact}
                  className="whitespace-nowrap rounded-full bg-[#2563EB] px-3 py-2 text-white transition-transform hover:scale-105 active:scale-95 sm:px-5">
            {t('nav.cta')}
          </button>
        </div>
      </div>
    </nav>
  );
}
