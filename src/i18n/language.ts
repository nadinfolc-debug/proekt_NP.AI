import { useSyncExternalStore } from 'react';
import { english } from './en';
export type Language = 'ru' | 'en';
let language: Language = 'ru';
if (typeof window !== 'undefined') { try { if(localStorage.getItem('np-language') === 'en') language='en'; } catch {} }
const listeners = new Set<() => void>();
export function setLanguage(next: Language) {
  language=next;
  try {localStorage.setItem('np-language',next);} catch {}
  document.documentElement.lang=next;
  listeners.forEach(listener=>listener());
}
export function useLanguage() {
  return useSyncExternalStore(listener=>{listeners.add(listener);return()=>{listeners.delete(listener);};},()=>language,()=> 'ru' as Language);
}
export function t<T>(value:T):T {
  if(language==='ru' || typeof value!=='string') return value;
  const normalized=value.replace(/\s+/g,' ').trim();
  const translated=english[normalized];
  if(translated) return value.replace(normalized,translated) as T;
  return value as T;
}
if(typeof document!=='undefined') document.documentElement.lang=language;
