export type Lang = 'pt' | 'en';
export type PageKey = 'home' | 'personal' | 'professional' | 'projects';

export const langs: Lang[] = ['pt', 'en'];

export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };
export const ogLocale: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US' };

/** Rotas de cada página, por idioma. */
export const routes: Record<Lang, Record<PageKey, string>> = {
  pt: { home: '/', personal: '/pessoal', professional: '/profissional', projects: '/projetos' },
  en: { home: '/en/', personal: '/en/personal', professional: '/en/professional', projects: '/en/projects' },
};

/** Ordem e numeração das seções internas. */
export const sections: { key: Exclude<PageKey, 'home'>; numeral: string }[] = [
  { key: 'personal', numeral: 'II' },
  { key: 'professional', numeral: 'III' },
  { key: 'projects', numeral: 'IV' },
];

export const links = {
  github: 'https://github.com/caramujox',
  linkedin: 'https://www.linkedin.com/in/caramujox/',
};

export const ui = {
  pt: {
    name: 'Caio de Araujo Morais',
    role: 'Engenheiro de Software',
    nav: { home: 'Início', personal: 'Pessoal', professional: 'Profissional', projects: 'Projetos' },
    themeToDark: 'Tema escuro',
    themeToLight: 'Tema claro',
    langLabel: 'Idioma',
    skip: 'Pular para o conteúdo',
    monogramLabel: 'Caio de Araujo Morais — página inicial',
    sectionsLabel: 'Seções',
    footerLinksLabel: 'Links externos',
    photo: 'Foto',
    externalNew: '(abre em nova aba)',
  },
  en: {
    name: 'Caio de Araujo Morais',
    role: 'Software Engineer',
    nav: { home: 'Home', personal: 'Personal', professional: 'Professional', projects: 'Projects' },
    themeToDark: 'Dark mode',
    themeToLight: 'Light mode',
    langLabel: 'Language',
    skip: 'Skip to content',
    monogramLabel: 'Caio de Araujo Morais — home page',
    sectionsLabel: 'Sections',
    footerLinksLabel: 'External links',
    photo: 'Photo',
    externalNew: '(opens in a new tab)',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
