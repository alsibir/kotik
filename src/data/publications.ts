import type {Lang} from './ui';

export const categories = {
  rhetoric: ['Ораторское искусство и риторика', 'Public speaking and rhetoric', 'Řečnictví a rétorika'],
  philosophy: ['Философия', 'Philosophy', 'Filozofie'],
  acting: ['Актёрское мастерство', 'Acting', 'Herectví'],
  history: ['Общая история', 'General history', 'Obecné dějiny'],
  'military-history': ['Военная история', 'Military history', 'Vojenské dějiny'],
  psychology: ['Психология', 'Psychology', 'Psychologie'],
  gestures: ['Язык жестов и мимика', 'Gestures and facial expressions', 'Gesta a mimika'],
  'verbal-defense': ['Словесная борьба', 'Verbal self-defence', 'Slovní sebeobrana'],
  literature: ['Литература', 'Literature', 'Literatura'],
  traditions: ['Культура и традиции', 'Culture and traditions', 'Kultura a tradice'],
  proverbs: ['Пословицы и поговорки', 'Proverbs and sayings', 'Přísloví a rčení'],
  computers: ['Компьютеры и интернет', 'Computers and the internet', 'Počítače a internet'],
  art: ['Искусство', 'Art', 'Umění'],
} satisfies Record<string, [string, string, string]>;

export type Category = keyof typeof categories;
export type Kind = 'article' | 'note';

export const local = (lang: Lang, ru: string, en: string, cs: string) => ({ru, en, cs}[lang]);
export const categoryLabel = (lang: Lang, category: Category) => local(lang, ...categories[category]);
export const formatLabel = (lang: Lang, kind: Kind) => kind === 'note'
  ? local(lang, 'Заметка', 'Note', 'Poznámka')
  : local(lang, 'Статья', 'Article', 'Článek');
export const lessonPath = (number: number) => 'shss/lesson-' + String(number).padStart(2, '0');
