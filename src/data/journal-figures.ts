import delivery from '../../design/blog-source/reading-20261101/delivery.png';
import picnic from '../../design/blog-source/reading-20261101/picnic.png';
import kitchen from '../../design/blog-source/reading-20261101/kitchen.png';
import svetlogorskBreakfast from '../../design/blog-source/reading-20261107/svetlogorsk-breakfast.png';

import zelenogradskBakery from '../../design/blog-source/reading-20261107/zelenogradsk-bakery-formats.png';
import applePreparation from '../../design/blog-source/reading-20261107/apple-recipe-preparation.png';
import cabbagePreparation from '../../design/blog-source/reading-20261107/cabbage-recipe-preparation.png';
import quicheAssembly from '../../design/blog-source/reading-20261107/quiche-recipe-assembly.png';
import companyFlavours from '../../design/blog-source/reading-20261130/company-flavours.png';
import companySetExamples from '../../design/blog-source/reading-20261130/company-set-examples.png';
import pieTravelBox from '../../design/blog-source/reading-20261202/pie-travel-box.png';
import pieTravelChecklist from '../../design/blog-source/reading-20261202/pie-travel-checklist.png';

const scenes = {
  delivery: { image: delivery, alt: 'Пирог в крафтовой коробке, чашки и блокнот на деревянном столе у окна с видом на Балтику', caption: 'Для ужина в апартаментах удобно заранее продумать общий стол: еду, напитки и посуду.' },
  picnic: { image: picnic, alt: 'Нарезанный пирог на деревянной доске, чай и ягоды на столе у Балтийского моря', caption: 'Пирог для общего стола: нарежьте порции и подготовьте всё для подачи до начала трапезы.' },
  kitchen: { image: kitchen, alt: 'Золотистый пирог с открытым срезом, скалка, грибы, зелень и ягоды на деревянном столе', caption: 'Тесто, начинка и подача — три детали, из которых складывается впечатление от пирога.' },
};

/** Shared editorial cutaways supplement each article's own unique cover. */
export function journalFigures(slug: string, sectionCount: number, city = false) {
  if (slug === 'kish-s-kuritsey-i-gribami') return [
    { image: quicheAssembly, afterSection: 1, alt: 'Песочная основа в форме с курицей и грибами; отдельно стоят миска сливочно-яичной заливки и тарелка тёртого сыра', caption: 'Сборка киша: начинку распределяют по основе, затем добавляют заливку и сыр.' },
  ];
  if (slug === 'zalivnoy-pirog-s-kapustoy-na-kefire') return [
    { image: cabbagePreparation, afterSection: 0, alt: 'Капуста в дуршлаге, нарезанные варёные яйца и отдельная миска с кефирным тестом на деревянном столе', caption: 'Разделите продукты для начинки и теста до замеса. Количества сверяйте с таблицей; иллюстрация показывает этап подготовки.' },
  ];
  if (slug === 'yablochnyy-pirog-v-duhovke') return [
    { image: applePreparation, afterSection: 0, alt: 'Редакционная иллюстрация: яблоки, яйца, миски с мукой и сахаром, венчик и нарезанные яблочные дольки на деревянном столе', caption: 'Подготовьте продукты перед замесом. Количества сверяйте с таблицей; на иллюстрации показан общий набор ингредиентов.' },
  ];
  if (slug === 'gde-pozavtrakat-v-zelenogradske') return [
    { image: svetlogorskBreakfast, afterSection: 2, alt: 'Редакционная иллюстрация завтрака у Балтики: омлет, сырники, каша, круассан и кофе на деревянном столе', caption: 'Разные блюда за одним столом: выбирайте завтрак по меню, времени и своему маршруту. Редакционная иллюстрация.' },
    { ...scenes.picnic, afterSection: Math.min(8, sectionCount - 1), caption: 'Для еды на прогулке заранее продумайте упаковку, напитки и подачу.' },
  ];
  // Keep the earlier cutaways beside their original text when this city guide grows.
  if (slug === 'gde-poest-v-svetlogorske' && sectionCount > 10) return [
    { ...scenes.delivery, afterSection: 1 },
    { ...scenes.picnic, afterSection: 6 },
    { image: svetlogorskBreakfast, afterSection: 10, alt: 'Иллюстрированный семейный завтрак: омлет, сырники, каша и круассан на деревянном столе у окна с видом на Балтику', caption: 'Редакционная иллюстрация, созданная с помощью ИИ. Не фотография конкретного кафе или его блюд.' },
  ];
  if (slug === 'pekarni-i-pirogi-v-zelenogradske' && sectionCount > 4) return [
    { ...scenes.delivery, afterSection: 1 },
    { image: zelenogradskBakery, afterSection: 5, alt: 'Иллюстрированный прилавок приморской пекарни: целый пирог, отдельный кусок, багет, хлеб и вишнёвый штрудель', caption: 'Целое изделие и порция решают разные задачи. Редакционная ИИ-иллюстрация вымышленной пекарни.' },
  ];
  const coastal = /piknik|s-soboy|perevezti|kompaniyu|den-rozhdeniya|kofe-breyk|furshet|chto-pit/.test(slug);
  const atHome = city || /apartament|dostavka|uzhin|obed-v-ofis/.test(slug);
  const primary = atHome ? scenes.delivery : coastal ? scenes.picnic : scenes.kitchen;
  const result = [{ ...primary, afterSection: Math.min(1, sectionCount - 1) }];
  if (sectionCount >= 6) result.push({ ...(coastal ? scenes.delivery : scenes.picnic), afterSection: Math.max(3, Math.floor(sectionCount * .65)) });
  if (slug === 'kak-vybrat-pirogi-na-kompaniyu') result.push(
    { image: companyFlavours, afterSection: 4, alt: 'Три начинки для общего стола: мясо, капуста, яблоко и брусника. Список вопросов к каждому вкусу приведён в таблице выше.', caption: 'Распределите вес с учётом вкусов гостей и проверьте состав теста и начинки.' },
    { image: companySetExamples, afterSection: 5, alt: 'На шестерых 1,5 кг: мясо 1 кг и капуста 500 г. На девятерых 2,5 кг: мясо и капуста по 1 кг, яблоко с брусникой 500 г.', caption: 'Две подборки при расчёте 250 г на гостя. Для девятерых 2,25 кг округлены вверх до 2,5 кг.' },
  );
  if (slug === 'kak-perevezti-pirog') result.push(
    { image: pieTravelBox, afterSection: 0, alt: 'Разрез коробки с пирогом. Пищевая подложка опирается на дно. Боковые упоры удерживают подложку. Между пирогом и крышкой есть зазор.', caption: 'По бокам зафиксируйте подложку. Дно коробки должно полностью опираться на ровную поверхность.' },
    { image: pieTravelChecklist, afterSection: 4, alt: 'Перед дорогой проверьте срок и температуру по маркировке, закрепите коробку, подготовьте термосумку при необходимости и освободите место для хранения по приезде.', caption: 'Проверьте условия хранения до выезда. Сразу определите, куда убрать пирог, если подача будет позже.' },
  );
  return result;
}
