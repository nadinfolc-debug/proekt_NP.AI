import { setLanguage, useLanguage } from '../i18n/language';
import './language-toggle.css';

export function LanguageToggle() {
  const language = useLanguage();
  return <div className="language-toggle" role="group" aria-label={language === 'ru' ? 'Язык сайта' : 'Website language'}>
    <button type="button" lang="ru" aria-pressed={language === 'ru'} onClick={() => setLanguage('ru')}>RU</button>
    <span aria-hidden="true">/</span>
    <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
  </div>;
}
