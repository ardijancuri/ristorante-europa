import menu from './menu.json' with { type: 'json' }
import additives from './additives.json' with { type: 'json' }

// Match the source wording rather than array positions. A change to the order,
// price, volume or additive codes needs to be made only in the source menu.
const inLanguages = (en, it, fr) => ({ en, it, fr })

const translations = {
  'Zuppe / Suppen': inLanguages('Zuppe / Soups', 'Zuppe', 'Zuppe / Soupes'),
  'Antipasti / Vorspeisen': inLanguages('Antipasti / Starters', 'Antipasti', 'Antipasti / Entrées'),
  'Insalata / Salate': inLanguages('Insalate / Salads', 'Insalate', 'Insalate / Salades'),
  'Al Forno / aus dem Ofen': inLanguages('Al forno / Oven-baked pasta', 'Pasta al forno', 'Al forno / Pâtes au four'),
  'Spezialitäten des Hauses': inLanguages('House specialities', 'Specialità della casa', 'Spécialités de la maison'),
  'Risotto / Reisgerichte': inLanguages('Risotto', 'Risotti', 'Risottos'),
  'Alle Pizzas sind mit Mozzarella belegt': inLanguages('All our pizzas come with mozzarella.', 'Tutte le nostre pizze sono condite con mozzarella.', 'Toutes nos pizzas sont garnies de mozzarella.'),
  'Vom Schwein': inLanguages('Pork', 'Maiale', 'Porc'),
  'Vom Rind': inLanguages('Beef', 'Manzo', 'Bœuf'),
  'Specialità di Pesce / Fischspezialitäten': inLanguages('Fish specialities', 'Specialità di pesce', 'Spécialités de poisson'),
  'Alkoholfreie Getränke': inLanguages('Soft drinks', 'Bevande analcoliche', 'Boissons sans alcool'),
  'Spirituosen': inLanguages('Spirits', 'Liquori e distillati', 'Spiritueux'),
  'Warme Getränke': inLanguages('Hot drinks', 'Bevande calde', 'Boissons chaudes'),
  'Bier vom Fass': inLanguages('Draught beer', 'Birre alla spina', 'Bières pression'),
  'Flaschenbiere': inLanguages('Bottled beer', 'Birre in bottiglia', 'Bières en bouteille'),
  'Offene Weine · Rot / Rosé': inLanguages('Wine by the glass · Red & rosé', 'Vini al calice · Rossi e rosati', 'Vins au verre · Rouges et rosés'),
  'Offene Weine · Weiß': inLanguages('Wine by the glass · White', 'Vini al calice · Bianchi', 'Vins au verre · Blancs'),
  'Sekt & Champagner': inLanguages('Sparkling wine & champagne', 'Spumanti e champagne', 'Vins effervescents et champagnes'),
  'Unsere Empfehlung': inLanguages('Our recommendations', 'I nostri consigli', 'Nos suggestions'),

  // Soups, starters and salads
  'italienische Gemüsesuppe': inLanguages('Italian vegetable soup', 'Minestrone di verdure', 'Soupe italienne aux légumes'),
  'Tomatencremesuppe': inLanguages('Cream of tomato soup', 'Crema di pomodoro', 'Velouté de tomates'),
  'Parmaschinken mit Melone': inLanguages('Parma ham with melon', 'Prosciutto di Parma e melone', 'Jambon de Parme et melon'),
  'Mozzarella mit Tomaten & Basilikum': inLanguages('Mozzarella with tomatoes and basil', 'Mozzarella con pomodori e basilico', 'Mozzarella, tomates et basilic'),
  'gemischter Vorspeisenteller nach Art des Hauses': inLanguages('Our selection of antipasti', 'Antipasti misti della casa', 'Assortiment d’antipasti maison'),
  'nach Art des Hauses': inLanguages('Our house recipe', 'Alla maniera della casa', 'À la façon de la maison'),
  'grüner Salat': inLanguages('Green salad', 'Insalata verde', 'Salade verte'),
  'gemischter Salat': inLanguages('Mixed salad', 'Insalata mista', 'Salade composée'),
  'Tomatensalat': inLanguages('Tomato salad', 'Insalata di pomodori', 'Salade de tomates'),
  'Grüner Salat mit Thunfisch, Zwiebeln und Tomaten': inLanguages('Green salad with tuna, onions and tomatoes', 'Insalata verde con tonno, cipolle e pomodori', 'Salade verte au thon, aux oignons et aux tomates'),
  'gem. Salat mit Thunfisch, Tomaten, Oliven und Schafskäse': inLanguages('Mixed salad with tuna, tomatoes, olives and sheep’s milk cheese', 'Insalata mista con tonno, pomodori, olive e formaggio di pecora', 'Salade composée, thon, tomates, olives et fromage de brebis'),
  'gem. Salat mit Artischocken, Schinken, Oliven, Ei, Zwiebeln und Emmentaler Käse': inLanguages('Mixed salad with artichokes, ham, olives, egg, onions and Emmental', 'Insalata mista con carciofi, prosciutto, olive, uovo, cipolle ed Emmental', 'Salade composée, artichauts, jambon, olives, œuf, oignons et emmental'),
  'Salate der Saison, Tomaten, Zwiebel, Thunfisch, Oliven': inLanguages('Seasonal leaves with tomatoes, onion, tuna and olives', 'Insalate di stagione, pomodori, cipolla, tonno e olive', 'Salades de saison, tomates, oignon, thon et olives'),
  'Salatplatte mit Putenstreifen': inLanguages('Turkey salad', 'Insalata di tacchino', 'Salade de dinde'),
  'gem. Salat mit Putenstreifen': inLanguages('Mixed salad with strips of turkey', 'Insalata mista con straccetti di tacchino', 'Salade composée aux émincés de dinde'),

  // Pasta and risotto
  'mit Tomatensauce': inLanguages('With tomato sauce', 'Al sugo di pomodoro', 'Sauce tomate'),
  'mit Hackfleisch': inLanguages('With minced meat', 'Con carne macinata', 'À la viande hachée'),
  'Knoblauch-Spaghetti, scharf mit Cocktailtomaten': inLanguages('Spicy garlic spaghetti with cherry tomatoes', 'Spaghetti piccanti con aglio e pomodorini', 'Spaghettis relevés à l’ail et aux tomates cerises'),
  'mit Basilikum & Knoblauch': inLanguages('With basil and garlic', 'Con basilico e aglio', 'Au basilic et à l’ail'),
  'Speck, Sahne & Ei': inLanguages('Bacon, cream and egg', 'Pancetta, panna e uovo', 'Lardons, crème et œuf'),
  'mit Fleischstückchen, Tomaten-Sahne-Sauce, scharf': inLanguages('Pieces of meat in a spicy tomato and cream sauce', 'Bocconcini di carne in salsa piccante di pomodoro e panna', 'Morceaux de viande, sauce tomate à la crème relevée'),
  'mit Meeresfrüchten': inLanguages('With seafood', 'Ai frutti di mare', 'Aux fruits de mer'),
  'mit Hackfleischsauce': inLanguages('With a minced meat sauce', 'Al ragù di carne', 'Sauce à la viande hachée'),
  'mit vier Käsesorten': inLanguages('With four cheeses', 'Ai quattro formaggi', 'Aux quatre fromages'),
  'Tomatensauce scharf': inLanguages('Spicy tomato sauce', 'Sugo di pomodoro piccante', 'Sauce tomate pimentée'),
  'mit Erbsen, Vorderschinken, frischen Champignons, in Tomaten-Sahne-Sauce': inLanguages('Peas, shoulder ham and fresh mushrooms in a tomato and cream sauce', 'Piselli, spalla cotta e funghi champignon freschi in salsa di pomodoro e panna', 'Petits pois, jambon d’épaule et champignons frais, sauce tomate à la crème'),
  'mit Lachs': inLanguages('With salmon', 'Al salmone', 'Au saumon'),
  '„Wald & Meer“, mit frischen Champignons & Shrimps': inLanguages('“Forest and sea” with fresh mushrooms and prawns', '«Bosco e mare» con funghi champignon freschi e gamberetti', '« Terre et mer » aux champignons frais et aux crevettes'),
  'mit frischem Gemüse': inLanguages('With fresh vegetables', 'Con verdure fresche', 'Aux légumes frais'),
  'mit Sahnesauce & Schinken': inLanguages('With ham in a cream sauce', 'Con panna e prosciutto', 'À la crème et au jambon'),
  'gefüllt mit Hackfleisch, Vorderschinken, Champignons': inLanguages('Filled with minced meat, shoulder ham and mushrooms', 'Ripieni di carne macinata, spalla cotta e funghi champignon', 'Farcis à la viande hachée, au jambon d’épaule et aux champignons'),
  'mit Schinken, Champignons, Bolognese': inLanguages('With ham, mushrooms and Bolognese sauce', 'Con prosciutto, funghi champignon e ragù alla bolognese', 'Jambon, champignons et sauce bolognaise'),
  'Tortellini Crema, Rigatoni Bolognese und Tagliatelle al Pesto, ab 2 Personen': inLanguages('Tortellini Crema, Rigatoni Bolognese and Tagliatelle al Pesto, for two or more', 'Tortellini alla crema, rigatoni alla bolognese e tagliatelle al pesto, per almeno due persone', 'Tortellini à la crème, rigatoni à la bolognaise et tagliatelles au pesto, dès deux personnes'),
  'mit Ricotta & Spinat': inLanguages('With ricotta and spinach', 'Con ricotta e spinaci', 'À la ricotta et aux épinards'),
  'mit Shrimps': inLanguages('With prawns', 'Con gamberetti', 'Aux crevettes'),
  'mit Gorgonzolasauce': inLanguages('With Gorgonzola sauce', 'Con salsa al gorgonzola', 'Sauce au gorgonzola'),
  'Gnocchi mit Tomaten & Rucola': inLanguages('Gnocchi with tomatoes and rocket', 'Gnocchi con pomodori e rucola', 'Gnocchis aux tomates et à la roquette'),

  // Pizza
  'Pizzabrot': inLanguages('Pizza bread', 'Pane di pizza', 'Pain à pizza'),
  'mit Sardellen, Kapern & Oliven': inLanguages('Anchovies, capers and olives', 'Acciughe, capperi e olive', 'Anchois, câpres et olives'),
  'mit Salami, Oliven & Peperoni': inLanguages('Salami, olives and chilli peppers', 'Salame, olive e peperoncini', 'Salami, olives et piments'),
  'mit Vorderschinken': inLanguages('Shoulder ham', 'Spalla cotta', 'Jambon d’épaule'),
  'mit Zwiebeln': inLanguages('Onions', 'Cipolle', 'Oignons'),
  'Paprika': inLanguages('Sweet pepper', 'Peperoni', 'Poivron'),
  'mit frischen Champignons': inLanguages('Fresh mushrooms', 'Funghi champignon freschi', 'Champignons frais'),
  'mit Salami & frischen Champignons': inLanguages('Salami and fresh mushrooms', 'Salame e funghi champignon freschi', 'Salami et champignons frais'),
  'mit Vorderschinken & frischen Champignons': inLanguages('Shoulder ham and fresh mushrooms', 'Spalla cotta e funghi champignon freschi', 'Jambon d’épaule et champignons frais'),
  'mit Tomaten & Käse': inLanguages('Tomatoes and cheese', 'Pomodori e formaggio', 'Tomates et fromage'),
  'mit Vorderschinken & Spiegelei': inLanguages('Shoulder ham and a fried egg', 'Spalla cotta e uovo al tegamino', 'Jambon d’épaule et œuf au plat'),
  'mit Champignons, Salami, Vorderschinken, Artischocken & Spargel': inLanguages('Mushrooms, salami, shoulder ham, artichokes and asparagus', 'Funghi champignon, salame, spalla cotta, carciofi e asparagi', 'Champignons, salami, jambon d’épaule, artichauts et asperges'),
  'mit Thunfisch': inLanguages('Tuna', 'Tonno', 'Thon'),
  'Spargel, Paprika, frische Champignons & Artischocken': inLanguages('Asparagus, sweet peppers, fresh mushrooms and artichokes', 'Asparagi, peperoni, funghi champignon freschi e carciofi', 'Asperges, poivrons, champignons frais et artichauts'),
  'mit Lachs & Spinat': inLanguages('Salmon and spinach', 'Salmone e spinaci', 'Saumon et épinards'),
  'Pizzatasche gefüllt mit Champignons & Vorderschinken': inLanguages('Folded pizza filled with mushrooms and shoulder ham', 'Pizza ripiena di funghi champignon e spalla cotta', 'Pizza chausson aux champignons et au jambon d’épaule'),
  'mit scharfer Salami & Peperoni': inLanguages('Spicy salami and chilli peppers', 'Salame piccante e peperoncini', 'Salami piquant et piments'),
  'mit Rucola, Parmaschinken & Parmesankäse': inLanguages('Rocket, Parma ham and Parmesan', 'Rucola, prosciutto di Parma e parmigiano', 'Roquette, jambon de Parme et parmesan'),
  'mit Gorgonzolakäse & Spinat': inLanguages('Gorgonzola and spinach', 'Gorgonzola e spinaci', 'Gorgonzola et épinards'),
  'mit Thunfisch & Zwiebel': inLanguages('Tuna and onion', 'Tonno e cipolla', 'Thon et oignon'),
  'vier versch. Käsesorten': inLanguages('Four different cheeses', 'Quattro tipi di formaggio', 'Quatre fromages'),
  'frische Champignons, Speck, Zwiebel': inLanguages('Fresh mushrooms, bacon and onion', 'Funghi champignon freschi, pancetta e cipolla', 'Champignons frais, lardons et oignon'),
  'mit Parmaschinken & frischen Champignons': inLanguages('Parma ham and fresh mushrooms', 'Prosciutto di Parma e funghi champignon freschi', 'Jambon de Parme et champignons frais'),
  'mit Vorderschinken & Ananas': inLanguages('Shoulder ham and pineapple', 'Spalla cotta e ananas', 'Jambon d’épaule et ananas'),

  // Meat and fish
  'Paniertes Schnitzel': inLanguages('Breaded schnitzel', 'Cotoletta impanata', 'Escalope panée'),
  'mit Pommes & Salat': inLanguages('With chips and salad', 'Con patatine fritte e insalata', 'Frites et salade'),
  'mit Nudeln & Beilagensalat': inLanguages('With pasta and a side salad', 'Con pasta e insalata di contorno', 'Pâtes et salade d’accompagnement'),
  'mit Pommes & Beilagensalat': inLanguages('With chips and a side salad', 'Con patatine fritte e insalata di contorno', 'Frites et salade d’accompagnement'),
  'mit Spaghetti & Salat': inLanguages('With spaghetti and salad', 'Con spaghetti e insalata', 'Spaghettis et salade'),
  'Rumpsteak': inLanguages('Rump steak', 'Bistecca di manzo', 'Rumsteck'),
  'Rumpsteak al Pepe Verde': inLanguages('Rump steak with green peppercorns', 'Bistecca al pepe verde', 'Rumsteck au poivre vert'),
  'Pfeffersteak mit Kroketten & Salat': inLanguages('Pepper steak with croquettes and salad', 'Bistecca al pepe con crocchette e insalata', 'Steak au poivre, croquettes et salade'),
  'Rumpsteak „Foresta Nera“': inLanguages('Rump steak “Foresta Nera”', 'Bistecca «Foresta Nera»', 'Rumsteck « Foresta Nera »'),
  'Schwarzwälder Art, mit Zwiebeln, Speck, frischen Champignons, Pommes & Salat': inLanguages('Black Forest style, with onions, bacon, fresh mushrooms, chips and salad', 'Alla maniera della Foresta Nera, con cipolle, pancetta, funghi champignon freschi, patatine fritte e insalata', 'Façon Forêt-Noire, oignons, lardons, champignons frais, frites et salade'),
  'mit Bandnudeln & Salat': inLanguages('With ribbon pasta and salad', 'Con pasta a nastro e insalata', 'Pâtes en rubans et salade'),
  'Tintenfischtube, gegrillt, mit Broccoli & Salat': inLanguages('Grilled squid tubes with broccoli and salad', 'Calamari alla griglia con broccoli e insalata', 'Tubes de calamar grillés, brocolis et salade'),
  'Lachs gegrillt, mit Broccoli & Salat': inLanguages('Grilled salmon with broccoli and salad', 'Salmone alla griglia con broccoli e insalata', 'Saumon grillé, brocolis et salade'),
  'gemischte Fischplatte, gegrillt, mit Broccoli & Salat': inLanguages('Mixed grilled fish platter with broccoli and salad', 'Grigliata mista di pesce con broccoli e insalata', 'Assortiment de poissons grillés, brocolis et salade'),
  'Dorade auf Spinatbett, mit Spaghetti Aglio e Olio, Salat': inLanguages('Sea bream on a bed of spinach with spaghetti aglio e olio and salad', 'Orata su un letto di spinaci con spaghetti aglio e olio e insalata', 'Dorade sur un lit d’épinards, spaghettis à l’ail et à l’huile et salade'),

  // Drinks
  'Bonaqua Tafelwasser': inLanguages('Bonaqua table water', 'Acqua da tavola Bonaqua', 'Eau de table Bonaqua'),
  'San Pellegrino Mineralwasser': inLanguages('San Pellegrino mineral water', 'Acqua minerale San Pellegrino', 'Eau minérale San Pellegrino'),
  'Orangensaft': inLanguages('Orange juice', 'Succo d’arancia', 'Jus d’orange'),
  'Apfelsaft': inLanguages('Apple juice', 'Succo di mela', 'Jus de pomme'),
  'Apfelsaftschorle': inLanguages('Apple juice with sparkling water', 'Succo di mela con acqua frizzante', 'Jus de pomme à l’eau pétillante'),
  'Johannisbeersaftschorle': inLanguages('Currant juice with sparkling water', 'Succo di ribes con acqua frizzante', 'Jus de groseille à l’eau pétillante'),
  'Tasse Kaffee': inLanguages('Cup of coffee', 'Tazza di caffè', 'Tasse de café'),
  'Tasse Espresso': inLanguages('Espresso', 'Espresso', 'Expresso'),
  'Tasse Cappuccino': inLanguages('Cappuccino', 'Cappuccino', 'Cappuccino'),
  'Glas Tee': inLanguages('Glass of tea', 'Bicchiere di tè', 'Verre de thé'),
  'Fürstenberg Hefeweizen Hell': inLanguages('Fürstenberg pale wheat beer', 'Fürstenberg, birra di frumento chiara', 'Fürstenberg, bière de blé blonde'),
  'Fürstenberg Kristallweizen': inLanguages('Fürstenberg filtered wheat beer', 'Fürstenberg, birra di frumento filtrata', 'Fürstenberg, bière de blé filtrée'),
  'Fürstenberg Alkoholfrei': inLanguages('Fürstenberg alcohol-free', 'Fürstenberg analcolica', 'Fürstenberg sans alcool'),
  'Erdinger Weizen Alkoholfrei': inLanguages('Erdinger alcohol-free wheat beer', 'Erdinger, birra di frumento analcolica', 'Erdinger, bière de blé sans alcool'),
  'Weinschorle': inLanguages('Wine spritzer', 'Vino con acqua frizzante', 'Vin à l’eau pétillante'),
  'weiß oder rot': inLanguages('White or red', 'Bianco o rosso', 'Blanc ou rouge'),
  'Glas Prosecco': inLanguages('Glass of Prosecco', 'Calice di Prosecco', 'Verre de prosecco'),
  'Rot / Rosé': inLanguages('Red / Rosé', 'Rosso / Rosato', 'Rouge / Rosé'),
  'Weiß': inLanguages('White', 'Bianco', 'Blanc'),
  'Champagner': inLanguages('Champagne', 'Champagne', 'Champagne'),

  // Additives
  'mit Farbstoff': inLanguages('With colouring', 'Con colorante', 'Avec colorant'),
  'coffeinhaltig': inLanguages('Contains caffeine', 'Contiene caffeina', 'Contient de la caféine'),
  'chininhaltig': inLanguages('Contains quinine', 'Contiene chinino', 'Contient de la quinine'),
  'mit Konservierungsstoff Benzosäure': inLanguages('With benzoic acid as a preservative', 'Con acido benzoico come conservante', 'Avec de l’acide benzoïque comme conservateur'),
  'Antioxidationsmittel': inLanguages('Antioxidant', 'Antiossidante', 'Antioxydant'),
  'mit Süßstoff': inLanguages('With sweetener', 'Con edulcorante', 'Avec édulcorant'),
  'geschwärzt': inLanguages('Blackened', 'Annerito', 'Noirci'),
  'Geschmacksverstärker': inLanguages('Flavour enhancer', 'Esaltatore di sapidità', 'Exhausteur de goût'),
  'enthält eine Phenylalaninquelle': inLanguages('Contains a source of phenylalanine', 'Contiene una fonte di fenilalanina', 'Contient une source de phénylalanine'),
  'Stickoxydul': inLanguages('Nitrous oxide', 'Protossido di azoto', 'Protoxyde d’azote'),
}

const quotation = { en: '“$1”', it: '«$1»', fr: '« $1 »' }

function localise(lang) {
  // Italian dish names and brands keep their original spelling.
  const text = source => translations[source]?.[lang] ?? source.replace(/„([^“]+)“/g, quotation[lang])
  function description(source) {
    const parts = source.split(' · ').map(text)
    if (lang === 'en') parts[0] = parts[0].replace(/^(\d+),(\d+) l$/, '$1.$2 l')
    return parts.join(' · ')
  }
  return {
    menu: menu.map(section => ({
      ...section,
      title: text(section.title),
      ...(section.note && { note: text(section.note) }),
      items: section.items.map(item => ({
        ...item,
        name: text(item.name),
        ...(item.description && { description: description(item.description) }),
        price: lang === 'en' && item.price ? '€' + item.price.replace(' €', '').replace(',', '.') : item.price,
      })),
    })),
    additives: Object.fromEntries(Object.entries(additives).map(([key, value]) => [key, text(value)])),
  }
}

const original = { menu, additives }
const localised = new Map()

export function getMenu(lang) {
  if (!Object.hasOwn(quotation, lang)) return original
  if (!localised.has(lang)) localised.set(lang, localise(lang))
  return localised.get(lang)
}
