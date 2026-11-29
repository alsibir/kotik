import type {Lang} from './ui';
import {categoryLabel, type Category, type Kind} from './publications';

interface Publication {
  id: string;
  title: string;
  intro: string;
  category: Category;
  kind: Kind;
  date?: string;
  author?: string;
  related?: string;
  shss?: number;
  tags?: string[];
  sample?: boolean;
}

const originalCategories: Record<string, Category> = {
  character: 'literature',
  'fair-share': 'philosophy',
  picture: 'art',
};
const files=import.meta.glob('../content/blog/*/*.md',{query:'?raw',import:'default',eager:true}) as Record<string,string>;
export const posts = (lang: Lang) => Object.entries(files)
  .filter(([path]) => path.includes(`/${lang}/`))
  .map(([, raw]) => {
    const [, front, body] = raw.split(/^---\s*$/m, 3);
    const post = JSON.parse(front) as Publication;
    const category = post.category ?? originalCategories[post.id];
    return {
      ...post,
      category,
      kind: post.kind ?? 'article' as const,
      sample: post.sample ?? Boolean(originalCategories[post.id]),
      tag: categoryLabel(lang, category),
      body: body.trim(),
    };
  })
  .sort((left, right) => (right.date ?? '').localeCompare(left.date ?? ''));

export const projects=(lang:Lang)=>({ru:[['Речь на три минуты','Выбрать вопрос, подготовить доводы и выступить перед наставником. Результат: текст речи и лист обратной связи.'],['Три языка — одна просьба','Составить по три вежливые просьбы на русском, английском и чешском. Результат: карточки с пояснением ситуации.'],['История одного предмета','Сравнить два источника о музейном предмете. Результат: короткая справка с датами, ссылками и обозначенными сомнениями.'],['Викторина о рассуждениях','Придумать пять вопросов с объяснениями ответов. Затем собрать простую веб-страницу. Результат: HTML-викторина без сбора данных.']],en:[['A three-minute speech','Choose a question, prepare reasons and speak to a mentor. Output: a speech text and a feedback sheet.'],['Three languages, one request','Write three polite requests each in Russian, English and Czech. Output: cards explaining the situations.'],['The history of one object','Compare two sources about a museum object. Output: a short report with dates, links and uncertainties.'],['A reasoning quiz','Write five questions with explanations. Then build a simple web page. Output: an HTML quiz that collects no data.']],cs:[['Tříminutový projev','Vyber otázku, připrav důvody a vystup před průvodcem. Výstup: text projevu a list zpětné vazby.'],['Tři jazyky, jedna prosba','Napiš tři zdvořilé prosby v ruštině, angličtině i češtině. Výstup: kartičky s vysvětlením situací.'],['Historie jednoho předmětu','Porovnej dva zdroje o muzejním předmětu. Výstup: krátká zpráva s daty, odkazy a nejistotami.'],['Kvíz o uvažování','Vymysli pět otázek s vysvětlením odpovědí. Potom vytvoř jednoduchou webovou stránku. Výstup: HTML kvíz bez sběru údajů.']]}[lang]);
