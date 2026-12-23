export type PageRoute =
  | 'home'
  | 'menu'
  | 'drinks'
  | 'happy-hour'
  | 'brunch'
  | 'entertainment'
  | 'promotion'
  | 'visit'
  | 'rocky-hill-food';

export type MenuCategoryId =
  | 'soups-salads'
  | 'appetizers'
  | 'loaded-skillets'
  | 'burgers'
  | 'sandwiches'
  | 'sliders'
  | 'melts'
  | 'specialty-dishes'
  | 'sides'
  | 'kids-menu';

export interface DishItem {
  name: string;
  price: string;
  description?: string;
  note?: string;
  image?: string;
  imageAlt?: string;
}

export interface MenuCategoryGroup {
  id: MenuCategoryId;
  label: string;
  subtitle?: string;
  footerNote?: string;
  items: DishItem[];
}

export interface DrinkCategory {
  id: 'signature' | 'seasonal' | 'wine' | 'beer';
  label: string;
  subtitle: string;
  items: DishItem[];
}

export const TAVERN_IMAGES = {
  logo: '/src/assets/images/tavern-on-3-logo.webp',
  heroBar: '/src/assets/images/tavern-bar.webp',
  oldFashioned: '/src/assets/images/old-fashioned.webp',
  brunchMimosas: '/src/assets/images/brunch-mimosas.webp',
  diningRoom: '/src/assets/images/hero_tavern_dining_1797456412587.jpg',
  brunchSkillet: '/src/assets/images/brunch_short_rib_1797456414234.jpg',
  entertainmentFlyer: '/assets/aistudio/January_2027_Live_Music_Poster.jpg',
  promotionFlyer: '/assets/aistudio/A_New_Design-2_d50acd38.jpg',
} as const;

export const TAVERN_INFO = {
  name: 'Tavern on 3',
  fullName: 'Tavern on 3 Bar & Grill',
  street: '950 Cromwell Ave',
  cityState: 'Rocky Hill, Connecticut',
  cityStateZip: 'Rocky Hill, CT 06067',
  phoneDisplay: '(959) 230-4757',
  phoneHref: 'tel:+19592304757',
  email: 'tavernon3ct@gmail.com',
  emailHref: 'mailto:tavernon3ct@gmail.com',
  openTableHref: 'https://www.opentable.com/restref/client/?rid=1141981',
  orderOnlineHref: 'https://app.upserve.com/s/tavern-on-3-rockyhill',
  giftCardHref: 'https://app.upserve.com/b/tavern-on-3/gift-card',
  facebookHref: 'https://facebook.com/tavernon3bargrill',
  instagramHref: 'https://www.instagram.com/tavernon_3',
  mapsHref:
    'https://www.google.com/maps/place/Tavern+on+3/@41.644784,-72.6793114,17z/data=!3m1!4b1!4m5!3m4!1s0x89e64cefaa8a5331:0x62ca8d5bcc96c702!8m2!3d41.644784!4d-72.6771227',
  mapsEmbedSrc:
    'https://maps.google.com/maps?q=Tavern+on+3+950+Cromwell+Ave+Rocky+Hill+CT&t=&z=15&ie=UTF8&iwloc=&output=embed',
  storeHours: [
    { label: 'Mon – Wed', time: '11:30 AM – 9:00 PM' },
    { label: 'Thursday', time: '11:00 AM – 10:00 PM' },
    { label: 'Friday', time: '11:30 AM – 11:00 PM' },
    { label: 'Saturday', time: '11:00 AM – 11:00 PM' },
    { label: 'Sunday', time: '11:00 AM – 9:00 PM' },
  ],
  hours: [
    { label: 'Monday – Wednesday', time: '11:30 AM – 9:00 PM' },
    { label: 'Thursday', time: '11:00 AM – 10:00 PM' },
    { label: 'Friday', time: '11:30 AM – 11:00 PM' },
    { label: 'Saturday', time: '11:00 AM – 11:00 PM' },
    { label: 'Sunday', time: '11:00 AM – 9:00 PM' },
    { label: 'Brunch · Sat & Sun', time: '11:00 AM – 2:00 PM' },
    { label: 'Happy Hour · Mon – Fri', time: '2:00 PM – 6:00 PM' },
    { label: 'Live Music Fri · Karaoke Sat', time: 'Fri 6–9 PM · Sat Night' },
  ],
} as const;

export const MAIN_MENU_CATEGORIES: MenuCategoryGroup[] = [
  {
    id: 'soups-salads',
    label: 'Soups & Salads',
    subtitle:
      'Dressings: Ranch, Blue Cheese, Caesar, Balsamic Vinaigrette, Strawberry Vinaigrette, Apple Cider Vinaigrette, Cilantro Lime, Honey Mustard, T3 Burger Bowl, Sesame Ginger Soy.',
    footerNote:
      'Add protein for an additional charge: Grilled or Crispy Chicken (6 oz) +$6 · Burger (8 oz) +$8 · Steak (4 oz +$9 / 8 oz +$14) · Salmon (4 oz) +$10 · Veggie Burger (8 oz) +$7 · Shrimp (6) +$9.',
    items: [
      { name: 'French Onion Soup', price: '$9' },
      { name: "Shepherd's Pie Chowder", price: '$8 / $12', note: 'Cup / Bowl' },
      { name: 'Chili', price: '$8 / $12', note: 'Cup / Bowl' },
      {
        name: 'Cran Apple Salad',
        price: '$14',
        description:
          'Mixed greens topped with Granny Smith apples, goat cheese, pecans and cranberries tossed in our apple cider vinaigrette.',
      },
      {
        name: 'Tavern Cobb Salad',
        price: '$13',
        description:
          'Romaine lettuce with egg, onion, bacon bits, roasted red peppers, tomato, topped with shredded cheddar cheese and your choice of dressing.',
      },
      {
        name: 'T3 Burger Bowl',
        price: '$16',
        description:
          'Crisp chopped romaine lettuce topped with ground beef, diced tomato, red onion, shredded mixed cheese, pickle chips and drizzled with our house-made T3 dressing.',
      },
      {
        name: 'Spicy Asian Chicken Salad',
        price: '$17',
        description:
          'Chopped romaine lettuce, mandarin oranges, sliced almonds, spicy Asian slaw, shredded carrots, crispy wontons, topped with grilled chicken and served with sesame ginger soy dressing.',
      },
      {
        name: 'Blue Cheese Strawberry Steak Salad',
        price: '$19',
        description:
          'Fresh mixed greens topped with blue cheese crumble, 5 oz sliced sirloin, strawberries and pecans.',
      },
      {
        name: 'Tex Mex Chicken Salad',
        price: '$17',
        description:
          'Fresh mixed greens topped with blackened chicken, black beans, corn, tomatoes, peppers and tortilla strips tossed in a cilantro lime dressing.',
      },
      {
        name: 'Caesar Salad',
        price: '$13',
        description:
          'Crisp romaine tossed with croutons, parmesan cheese & Caesar dressing.',
      },
      {
        name: 'Crispy Buffalo Chicken Salad',
        price: '$17',
        description:
          'Romaine lettuce, shredded mixed cheese, diced tomato, red onion, carrots, topped with buffalo crispy chicken. Served with your choice of ranch or blue cheese dressing.',
      },
    ],
  },
  {
    id: 'appetizers',
    label: 'Appetizers',
    subtitle: 'Scratch tavern starters, wings eleven ways, and shareable plates.',
    items: [
      {
        name: 'Wings · Small (8) / Large (16)',
        price: '$14 / $27',
        description:
          'Sauces: Buffalo, Sweet Chili, Bourbon, Teriyaki, BBQ, Bang Bang. Dry Rubs: House Cajun Dry Rub, Garlic Parm, Lemon Pepper, or Plain.',
      },
      {
        name: 'Chicken Tenders',
        price: '$17',
        description:
          'Boneless chicken tenderloins battered and tossed in your choice of Buffalo, Sweet Chili, Bourbon, Teriyaki, BBQ, Bang Bang sauce or house-made dry rubs: Garlic Parmesan, House Cajun, Lemon Pepper, or Plain.',
      },
      {
        name: 'Tomato Mozz',
        price: '$11',
        description:
          'Sliced tomatoes and fresh mozzarella cheese topped with basil, olive oil, balsamic glaze, salt & pepper.',
      },
      {
        name: 'Bang Bang Shrimp',
        price: '$14',
        description:
          'Six lightly fried shrimp drizzled with our house-made Bang Bang sauce.',
      },
      {
        name: 'Baked Bavarian Pretzels',
        price: '$13',
        description:
          'Baked and salted, served with house Fat Tire Amber Ale cheese sauce and honey mustard.',
      },
      {
        name: 'Aleppo Pepper Cauliflower',
        price: '$12',
        description:
          'Spicy Aleppo pepper battered cauliflower, fried and served with ranch dipping sauce.',
      },
      {
        name: 'Pork Belly Cornbread Skillet',
        price: '$14',
        description:
          'Fried pork belly tossed in BBQ sauce, piled high on our house-made cornbread served in a personal skillet drizzled with honey.',
      },
      {
        name: 'Buffalo Chicken Dip',
        price: '$14',
        description:
          'Shredded chicken, mixed cheese, buffalo sauce and ranch dressing served with tortilla chips.',
      },
      {
        name: 'Tavern Calamari',
        price: '$15',
        description:
          'Hand-battered fresh calamari flash-fried, served with cherry peppers and your choice of cocktail, tartar or marinara sauce.',
      },
      {
        name: 'Nachos',
        price: '$14',
        description:
          'Topped with black olives, jalapeños, tomatoes & covered in melted cheese. Add Chicken (+$5), Steak (+$7), or Short Rib (+$7).',
      },
      {
        name: 'Mozzarella Sticks',
        price: '$13',
        description:
          'Crispy yet gooey breaded mozzarella sticks topped with parmesan and served with house-made marinara.',
      },
      {
        name: 'Steak & Cheese Egg Rolls',
        price: '$15',
        description:
          'Three egg rolls filled with shaved steak, melted cheese, peppers and onions, served with house-made T3 sauce.',
      },
      {
        name: 'Beef + Cilantro Empanadas',
        price: '$14',
        description:
          'Four beef empanadas fried and served with a side of our house chipotle mayo.',
      },
    ],
  },
  {
    id: 'loaded-skillets',
    label: 'Loaded Skillets',
    subtitle: 'Your choice of French Fries or Tater Tots in a cast-iron skillet.',
    items: [
      {
        name: 'Classic',
        price: '$13',
        description: 'Melted mixed shredded cheese and bacon bits.',
      },
      {
        name: 'Rodeo',
        price: '$15',
        description:
          'Onion rings, melted mixed shredded cheese, bacon bits and topped with BBQ sauce.',
      },
      {
        name: 'Philly Steak & Cheese',
        price: '$17',
        description:
          'Melted American cheese, shaved steak, mushrooms, onions and peppers.',
      },
      {
        name: 'Buffalo Chicken Bacon Ranch',
        price: '$16',
        description:
          'Melted mixed shredded cheese, shredded chicken, bacon bits and topped with buffalo and ranch dressing.',
      },
    ],
  },
  {
    id: 'burgers',
    label: 'Burgers',
    subtitle:
      '8 oz of hand-rolled ground sirloin served Pink or No Pink on a Brioche roll or wrap with choice of side. Gluten-Free Roll +$2. Sub Grilled Chicken Breast or Veggie Burger.',
    items: [
      {
        name: 'The Classic',
        price: '$16',
        description: 'American cheese topped with lettuce, tomato, and red onion.',
      },
      {
        name: 'Hangover Burger',
        price: '$18',
        description:
          'Topped with hash brown, bacon, American cheese, one sunny-side egg, lettuce, and tomato.',
      },
      {
        name: 'Rodeo Burger',
        price: '$18',
        description:
          'Melted cheddar with bacon, BBQ sauce, topped with onion rings.',
      },
      {
        name: 'Mushroom & Provolone Burger',
        price: '$17',
        description: 'Topped with Provolone cheese, sautéed mushrooms & onions.',
      },
      {
        name: 'Honey Goat Cheese Burger',
        price: '$18',
        description:
          'Crumbled goat cheese, sautéed onions, drizzled with honey.',
      },
      {
        name: 'Veggie Burger',
        price: '$15',
        description:
          'House-made with chickpeas, black beans, roasted red peppers, jalapeños, and panko breadcrumbs, served with lettuce, tomato & house chipotle mayo.',
      },
      {
        name: 'The Fire Man',
        price: '$18',
        description:
          'Melted cheddar cheese topped with applewood smoked bacon, jalapeños, chipotle mayo, sriracha ketchup and lettuce.',
      },
    ],
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    subtitle:
      'All sandwiches served on choice of Brioche roll or wrap with choice of side. Gluten-Free Roll +$2.',
    items: [
      {
        name: 'Crispy Honey Chicken',
        price: '$16',
        description:
          'Hand-battered fried chicken breast topped with house honey mustard, applewood smoked bacon, lettuce and tomato.',
      },
      {
        name: 'Buffalo Chicken',
        price: '$16',
        description:
          'Marinated in house buffalo sauce topped with bleu cheese crumble.',
      },
      {
        name: 'Classic Crispy Chicken',
        price: '$16',
        description:
          'Crispy fried chicken, T3 sauce, pickle chips and lettuce served on a brioche roll.',
      },
      {
        name: 'Fried Chicken',
        price: '$16',
        description:
          'Crispy fried chicken breast tossed in your choice of wing sauce or dry rub, topped with lettuce and tomato.',
      },
      {
        name: 'Bang Bang Wrap',
        price: '$16',
        description:
          'Your choice of crispy chicken or fried shrimp, bang bang sauce, lettuce, tomato and red onion.',
      },
      {
        name: 'Chicken Caesar Wrap',
        price: '$15',
        description:
          'Grilled chicken breast, crisp romaine lettuce, Parmesan cheese, croutons, and Caesar dressing.',
      },
      {
        name: '"Snack" Wrap',
        price: '$15',
        description:
          'Crispy chicken tenders, romaine lettuce, shredded cheese and your choice of ranch or honey mustard.',
      },
      {
        name: 'Caprese Chicken',
        price: '$16',
        description:
          'Grilled chicken breast topped with tomato, mozzarella, basil & balsamic drizzle.',
      },
      {
        name: 'Short Rib',
        price: '$18',
        description:
          'Slow-braised bourbon short rib topped with cheddar cheese & sautéed onions.',
      },
      {
        name: 'Steak & Cheese',
        price: '$17',
        description:
          'Sliced sirloin topped with sautéed onions, mushrooms & American cheese. Make it spicy with chipotle mayo and cherry peppers (+$1.50).',
      },
      {
        name: 'Chicken Philly',
        price: '$16',
        description:
          'Grilled chicken breast, mushrooms, caramelized onions, bacon, jalapeños and American cheese.',
      },
      {
        name: 'Filet of Fish',
        price: '$17',
        description:
          'Hand-battered fresh haddock flash-fried and topped with cheddar cheese and tartar sauce.',
      },
    ],
  },
  {
    id: 'sliders',
    label: 'Sliders',
    subtitle: 'Mini tavern favorites built for sharing or pairing with a draft.',
    items: [
      {
        name: 'T3 Sliders',
        price: '$15',
        description:
          'Your choice of beef or chicken topped with American cheese, pickle & our house-made T3 sauce.',
      },
      {
        name: 'Cajun Chicken Sliders',
        price: '$15',
        description:
          'Cajun-seasoned grilled chicken breast, provolone cheese, roasted red peppers, and chipotle mayo.',
      },
      {
        name: 'Rodeo Sliders',
        price: '$16',
        description:
          'Your choice of beef or grilled chicken breast, cheddar cheese, bacon, onion ring, and BBQ sauce.',
      },
      {
        name: 'Bacon Cheeseburger Sliders',
        price: '$16',
        description:
          'Beef sliders topped with American cheese, bacon, ketchup, mayo and pickle.',
      },
      {
        name: 'Buffalo Chicken Sliders',
        price: '$15',
        description:
          'Crispy chicken tossed in buffalo sauce, lettuce, tomato and ranch dressing.',
      },
      {
        name: 'Sweet Chili Chicken Sliders',
        price: '$15',
        description:
          'Crispy chicken tossed in sweet chili sauce, lettuce and Asian coleslaw.',
      },
      {
        name: 'Ham + Cheese Sliders',
        price: '$14',
        description:
          'Thin-sliced smoked ham with melted cheddar cheese sandwiched between warm rolls.',
      },
    ],
  },
  {
    id: 'melts',
    label: 'Melts',
    subtitle: 'Pressed on golden Texas toast and served with your choice of side.',
    items: [
      {
        name: 'Crispy Chicken Melt',
        price: '$17',
        description:
          'Cheddar cheese and bacon served with your choice of buffalo or BBQ sauce on Texas toast.',
      },
      {
        name: 'BLT Melt',
        price: '$14',
        description:
          'Bacon, lettuce, tomato, American cheese and mayo served on Texas toast.',
      },
      {
        name: 'Turkey Melt',
        price: '$16',
        description:
          'Hand-carved turkey, American cheese and bacon topped with cranberry mayo on Texas toast.',
      },
      {
        name: 'Short Rib Melt',
        price: '$18',
        description:
          'Slow-braised bourbon short rib topped with cheddar cheese and sautéed onions on Texas toast.',
      },
      {
        name: 'Mushroom Onion Provolone Melt',
        price: '$15',
        description:
          'Sautéed mushrooms, caramelized onions and Provolone cheese on Texas toast.',
      },
      {
        name: 'Burnt End Melt',
        price: '$18',
        description:
          'Smoked burnt ends tossed in house bourbon sauce with cheddar cheese.',
      },
    ],
  },
  {
    id: 'specialty-dishes',
    label: 'Specialty Dishes',
    subtitle: 'Hearty tavern plates, cast-iron comfort dishes, tacos, and quesadillas.',
    items: [
      {
        name: 'Mac-N-Cheese',
        price: '$16',
        description:
          'Cavatappi smothered in our house Fat Tire Amber Ale cheese sauce. Add Short Rib (+$6), Crispy Chicken (+$5), Buffalo Crispy Chicken (+$5), Pork Belly (+$6) or Bacon (+$3).',
      },
      {
        name: 'Cajun Penne Alfredo',
        price: '$17',
        description:
          'Penne tossed with roasted red peppers in our house Cajun Alfredo cream sauce. Add Grilled Chicken (+$5) or Shrimp (+$7).',
      },
      {
        name: 'Fajita Rice Bowl',
        price: '$18',
        description:
          'Crispy tortilla bowl filled with rice, black beans, roasted red peppers, sautéed onions, topped with sour cream, guacamole, and salsa. Choice of fajita chicken or shrimp.',
      },
      {
        name: 'Tacos',
        price: '$17',
        description:
          'Three tacos—choice of Shrimp, Chicken, Short Rib, Pork Belly or Shaved Steak—on flour tortillas with pico de gallo, shredded cheddar, cilantro & house chipotle mayo and choice of side.',
      },
      {
        name: 'Chicken Bacon Ranch Quesadilla',
        price: '$16',
        description:
          'Stuffed with grilled chicken, bacon, creamy ranch and cheddar cheese. Served with sour cream and salsa.',
      },
      {
        name: 'BBQ Chicken Quesadilla',
        price: '$15',
        description:
          'Grilled chicken, BBQ sauce, and shredded cheese served with a side of ranch.',
      },
      {
        name: 'Buffalo Chicken Quesadilla',
        price: '$15',
        description:
          'Grilled chicken, buffalo sauce, shredded cheese, and blue cheese crumbles served with ranch or blue cheese.',
      },
      {
        name: 'Fajita Quesadilla',
        price: '$16',
        description:
          'Grilled chicken or shaved steak seasoned with a fajita blend, sautéed onions, roasted red peppers, jalapeños, shredded cheese and chipotle mayo with sour cream and salsa.',
      },
      {
        name: 'Smoked Burnt Ends',
        price: '$24',
        description:
          'Smoked burnt ends topped with a light au jus, served with the vegetable of the day and your choice of mashed potatoes or rice.',
      },
      {
        name: 'Fish & Chips',
        price: '$20',
        description:
          'Fresh haddock served over French fries with tartar sauce and a lemon wedge.',
      },
      {
        name: 'Bourbon Grilled Salmon',
        price: '$24',
        description:
          'Fresh, daily delivered salmon glazed in house-made bourbon sauce and grilled. Served with vegetable of the day and mashed potatoes or rice.',
      },
      {
        name: 'Turkey Dinner',
        price: '$20',
        description:
          'Hand-carved turkey covered in brown gravy. Served with vegetable of the day and mashed potatoes or rice.',
      },
      {
        name: 'Lemon Chicken',
        price: '$21',
        description:
          'Grilled chicken breast over spinach in a light white wine lemon cream sauce, served with vegetable of the day and mashed potatoes or rice.',
      },
      {
        name: 'Tavern Sirloin',
        price: '$26',
        description:
          '8 oz center-cut sirloin cooked to your liking with house T3 seasoning, served with vegetable of the day and mashed potato or rice.',
      },
      {
        name: 'Tavern Meatloaf',
        price: '$20',
        description:
          'Homemade meatloaf topped with black pepper gravy, served with vegetable of the day and rice or mashed potatoes.',
      },
      {
        name: 'Tavern Skillet Pie',
        price: '$21',
        description:
          'Cast-iron skillet filled with crispy fried chicken, mashed potatoes, and corn, covered in gravy and melted cheddar cheese.',
      },
      {
        name: 'Chicken Pot Pie',
        price: '$20',
        description:
          'Cubed chicken breast, peas, and carrots in house-made chicken brown gravy, covered with flaky golden pie crust.',
      },
    ],
  },
  {
    id: 'sides',
    label: 'Sides',
    subtitle: 'Classic tavern sides and loaded upgrades.',
    items: [
      { name: 'French Fries', price: '$5' },
      { name: 'Sweet Potato Fries', price: '$6' },
      { name: 'Tater Tots', price: '$5' },
      { name: 'Onion Rings', price: '$7' },
      { name: 'Side House Salad', price: '$6' },
      { name: 'Side Caesar Salad', price: '$6' },
      { name: 'Vegetable of the Day', price: '$5' },
      { name: 'Rice', price: '$4' },
      { name: 'Mashed Potatoes', price: '$5' },
      {
        name: "Mac n' Cheese",
        price: '$8',
      },
      { name: 'Loaded French Fries', price: '$9' },
      { name: 'Loaded Tater Tots', price: '$9' },
      { name: 'Loaded Mashed Potatoes', price: '$8' },
    ],
  },
  {
    id: 'kids-menu',
    label: "Kid's Menu",
    subtitle: 'For our younger neighborhood regulars.',
    items: [
      {
        name: 'Cheeseburger Sliders',
        price: '$10',
        description: 'Includes side and beverage.',
      },
      {
        name: 'Chicken Tenders',
        price: '$10',
        description: 'Includes side and beverage.',
      },
      {
        name: 'Grilled Cheese',
        price: '$9',
        description: 'Includes side and beverage.',
      },
      {
        name: 'Mac & Cheese',
        price: '$9',
        description: 'Includes beverage.',
      },
      {
        name: 'Cheese Quesadilla',
        price: '$9',
        description: 'Includes side and beverage.',
      },
    ],
  },
];

export const DRINK_CATEGORIES: DrinkCategory[] = [
  {
    id: 'signature',
    label: 'Signature Cocktails',
    subtitle: 'House favorites shaken and stirred behind the bar.',
    items: [
      {
        name: "Tito's on Tap",
        price: '$10',
        description:
          'Chilled house-pour Tito’s Handmade Vodka served straight from the tap.',
      },
      {
        name: 'Texas Mule',
        price: '$12',
        description:
          'Tito’s Handmade Vodka, fresh lime juice, and crisp ginger beer in a chilled mug.',
      },
      {
        name: 'Strawtini',
        price: '$13',
        description:
          'Fresh muddled strawberry martini shaken cold with citrus notes.',
      },
      {
        name: 'Cucumber Martini',
        price: '$13',
        description:
          'Crisp cucumber-infused martini with bright botanical finish.',
      },
      {
        name: 'On 3 Espresso Martini',
        price: '$14',
        description:
          'Fresh-pulled espresso, vodka, dark coffee liqueur, and velvet crema.',
      },
      {
        name: 'Pomegranate Blood Orange Martini',
        price: '$14',
        description: 'Tart pomegranate and blood orange citrus shaken ice-cold.',
      },
      {
        name: 'Grapefruit Cosmo',
        price: '$13',
        description:
          'Ruby red grapefruit twist on the classic Tavern cosmopolitan.',
      },
      {
        name: 'Tavern Old Fashioned',
        price: '$14',
        description:
          'Small-batch bourbon, demerara, bitters, and expressed orange peel over big ice.',
      },
      {
        name: 'Spicy Cucumber Tavernita',
        price: '$13',
        description:
          'Cool cucumber meets jalapeño heat in our signature house margarita.',
      },
      {
        name: 'Rosé Margarita',
        price: '$13',
        description: 'Blanco tequila, crisp rosé float, lime, and agave.',
      },
      {
        name: 'Spicy Pineapple Margarita',
        price: '$13',
        description:
          'Charred pineapple, fresh jalapeño, lime, and silver tequila.',
      },
      {
        name: 'Peach Gin Fizz',
        price: '$12',
        description:
          'Botanical gin, orchard peach, lemon, and sparkling club soda.',
      },
      {
        name: 'Pineapple Mojito',
        price: '$12',
        description: 'White rum, muddled mint, fresh lime, and sweet pineapple.',
      },
      {
        name: 'Passionfruit Mojito',
        price: '$13',
        description:
          'Tropical passionfruit puree muddled with mint, lime, and rum.',
      },
    ],
  },
  {
    id: 'seasonal',
    label: 'Seasonal Cocktails',
    subtitle: 'Limited-run winter & cold-weather house specials.',
    items: [
      {
        name: 'Sugar Cookie Martini',
        price: '$14',
        description: 'Vanilla vodka, Irish cream, amaretto, and frosted rim.',
      },
      {
        name: 'Peppermint Mocha Espresso Martini',
        price: '$14',
        description:
          'Dark chocolate, fresh espresso, vodka, and crisp peppermint.',
      },
      {
        name: 'Snow White Margarita',
        price: '$14',
        description:
          'Creamy coconut, blanco tequila, triple sec, and fresh lime.',
      },
      {
        name: 'Winter Sangria',
        price: '$12',
        description:
          'Red wine steeped with spiced cranberry, orange peel, and warm brandy.',
      },
      {
        name: 'Gingerbread Cookie White Russian',
        price: '$13',
        description:
          'Spiced gingerbread syrup, vodka, coffee liqueur, and chilled cream.',
      },
    ],
  },
  {
    id: 'wine',
    label: 'Wine & Sangria',
    subtitle:
      'Prosecco, crisp whites, bold reds, and house sangria by the glass or carafe.',
    items: [
      {
        name: 'Prosecco & Sparkling Rosé',
        price: '$10 / $36',
        description: 'Dry Italian sparklers served chilled by the glass or bottle.',
      },
      {
        name: 'House Sangria',
        price: '$11 / $32',
        description:
          'Red or white house-steeped fruit sangria by the glass or pitcher.',
      },
      {
        name: 'Pinot Grigio · Chardonnay · Sauvignon Blanc',
        price: '$10 – $12',
        description: 'Crisp, bright pours from California and Italian vineyards.',
      },
      {
        name: 'Cabernet Sauvignon · Merlot · Pinot Noir',
        price: '$11 – $14',
        description:
          'Full-bodied reds curated to pair with sirloin burgers and short rib.',
      },
      {
        name: 'Sycamore Lane Selection',
        price: '$8',
        description:
          'Merlot, Cabernet Sauvignon, Pinot Grigio, and Chardonnay ($6 during Happy Hour).',
      },
    ],
  },
  {
    id: 'beer',
    label: 'Drafts & Bottles',
    subtitle: 'Rotating Connecticut craft taps alongside cold domestic bottles.',
    items: [
      {
        name: 'Rotating Connecticut Craft Taps',
        price: '$8 – $10',
        description:
          'Local New England IPAs, crisp pilsners, amber ales, and seasonal pours.',
      },
      {
        name: 'Domestic Bottled Classics',
        price: '$5 – $6',
        description:
          'Bud Light, Budweiser, Coors Light, Michelob Ultra, Miller Lite, Yuengling, Blue Moon & Sam Adams Lager.',
      },
    ],
  },
];

export const HAPPY_HOUR_FOOD: DishItem[] = [
  { name: '2 Tacos', price: '$7', description: 'Short Rib, Chicken, or Pork' },
  { name: '2 Beef Sliders', price: '$7' },
  {
    name: '5 Wings',
    price: '$7',
    description: '1 Sauce or dry rub of your choice',
  },
  { name: '2 Soft Pretzels', price: '$7' },
  { name: '3 Beef Empanadas', price: '$7' },
  { name: 'Nachos', price: '$7' },
  { name: 'Loaded Tots', price: '$7' },
  { name: 'Loaded Cheese Fries', price: '$7' },
  { name: 'Mozzarella Sticks', price: '$7' },
  { name: 'Buffalo Chicken Dip', price: '$7' },
  { name: 'Shrimp Skewer', price: '$7' },
  { name: 'Caesar Salad', price: '$7' },
  { name: 'House Salad', price: '$7' },
];

export const HAPPY_HOUR_DRINKS = [
  { price: '$7', name: "Tito's on Tap", detail: 'Chilled house tap pour' },
  {
    price: '$6',
    name: 'Sycamore Lane Glasses of Wine',
    detail: 'Merlot, Cabernet Sauvignon, Pinot Grigio, Chardonnay',
  },
  {
    price: '$5',
    name: 'Well Drinks',
    detail: 'Vodka, Gin, Rum & Tequila',
  },
  {
    price: '$7',
    name: 'House Drinks',
    detail: 'Cosmo, Margarita & Long Island Iced Tea',
  },
  {
    price: '$4',
    name: 'Domestic Bottled Beer',
    detail:
      'Bud Light, Budweiser, Coors Light, Michelob Ultra, Miller Lite, Yuengling, Blue Moon & Sam Adams Lager',
  },
];

export const BRUNCH_COCKTAILS: DishItem[] = [
  { name: 'On 3 Iced Coffee', price: '$12' },
  { name: 'House Sangria', price: '$11', description: 'Red or white' },
  {
    name: 'Loaded Mimosa',
    price: '$13',
    description: "Tito's on tap, Prosecco, triple sec & OJ",
  },
  { name: "Tito's on Tap", price: '$9' },
  { name: 'Mimosa', price: '$9' },
  { name: 'Bloody Mary or Maria', price: '$11' },
  {
    name: 'Loaded Mary',
    price: '$15',
    description: 'Olives, shrimp, bacon, celery and a tomato mozzarella skewer',
  },
  {
    name: 'Ultimate Mary',
    price: '$18',
    description:
      'Burger slider, cajun wing, pickle spear, bacon, olives and celery',
  },
  {
    name: 'Breakfast Shot',
    price: '$9',
    description: 'Captain Morgan with Buttershots liqueur and a chase of OJ',
  },
];

export const BRUNCH_DISHES: DishItem[] = [
  {
    name: 'Breakfast Tots',
    price: '$14',
    description:
      'Topped with melted cheddar cheese, crispy bacon bits and two sunny-side eggs.',
  },
  {
    name: 'Short Rib Skillet',
    price: '$19',
    description:
      'Home fries layered with slow-braised bourbon marinated short rib, cheddar cheese and sautéed onions topped with two sunny-side eggs.',
  },
  {
    name: 'Avocado Toast',
    price: '$15',
    description:
      'Creamy avocado spread on two pieces of Texas toast topped with two sunny-side eggs, bacon bits, "Everything But The Bagel" seasoning and crushed red pepper flakes.',
  },
  {
    name: 'Classic Stack',
    price: '$13',
    description:
      'Your choice of (2) waffles, pancakes or French toast served with butter and maple syrup. Add chocolate chips (pancakes only) +$2 or berries and whipped cream +$3.',
  },
  {
    name: 'Oreo Bash',
    price: '$15',
    description:
      'Your choice of (2) waffles, pancakes or French toast, crushed Oreos, chocolate sauce, icing and whipped cream.',
  },
  {
    name: "Reese's Puff",
    price: '$15',
    description:
      "Your choice of (2) waffles, pancakes or French toast, Reese's Puff cereal, peanut butter sauce, chocolate sauce and whipped cream.",
  },
  {
    name: 'Sweet + Salty',
    price: '$15',
    description:
      'Your choice of (2) waffles, pancakes or French toast, crushed pretzels, caramel sauce, chocolate sauce and whipped cream.',
  },
  {
    name: 'English Muffins Benny',
    price: '$17',
    description:
      'Our twist on a classic: two Bavarian soft pretzels topped with thin-sliced smoked ham, two poached eggs and hollandaise sauce.',
  },
  {
    name: 'Steak and Egg Burrito',
    price: '$17',
    description:
      'Stuffed with shaved steak, scrambled eggs, home fries and American cheese.',
  },
  {
    name: 'Chicken and Waffles',
    price: '$18',
    description:
      'Hand-battered seasoned chicken served over two buttermilk waffles topped with powdered sugar and served with a side of syrup.',
  },
  {
    name: 'Pancake Tacos',
    price: '$16',
    description:
      'Three tacos in a pancake shell with scrambled eggs, bacon and sausage served with a side of maple syrup.',
  },
  {
    name: 'Breakfast Tacos',
    price: '$15',
    description:
      'Three flour tortillas with scrambled eggs, cheddar cheese, bacon, and pico de gallo, topped with sriracha ketchup.',
  },
  {
    name: 'Spinach & Tomato Omelette',
    price: '$15',
    description: 'Scrambled eggs, spinach, tomato and goat cheese.',
  },
  {
    name: 'Lumberjack Omelette',
    price: '$17',
    description: 'Scrambled eggs, sausage, ham, bacon and maple syrup.',
  },
  {
    name: 'Steak Frites',
    price: '$24',
    description:
      '8 oz center-cut top sirloin served to your liking with two sunny-side eggs and French fries.',
  },
  {
    name: 'All American',
    price: '$15',
    description:
      'Two eggs, sunny-side or scrambled, your choice of bacon, sausage or ham, and home fries.',
  },
  {
    name: 'Build Your Own Breakfast Sandwich',
    price: '$14',
    description:
      'Your choice of bacon, ham or sausage, American cheese, two eggs cooked to your liking, served on a Brioche roll or Texas toast.',
  },
  {
    name: 'Brunch Sides',
    price: '$5 each',
    description: 'Home Fries · Sausage · Bacon',
  },
];

export const ENTERTAINMENT_SCHEDULE = {
  monthLabel: 'January',
  description:
    'A fresh entertainment flyer is issued every month featuring Friday evening live music and Saturday DJ Karaoke with Kelsey.',
  fridays: [
    {
      date: '08 Jan',
      act: 'The Acoustic Thunder',
      time: '6:00 PM – 9:00 PM',
      note: 'Friday Music Night',
    },
    {
      date: '15 Jan',
      act: 'Brett Potter',
      time: '6:00 PM – 9:00 PM',
      note: 'Friday Music Night',
    },
    {
      date: '22 Jan',
      act: 'Usual Suspects',
      time: '6:00 PM – 9:00 PM',
      note: 'Friday Music Night',
    },
    {
      date: '29 Jan',
      act: 'On The Fly - FCM Acoustic',
      time: '6:00 PM – 9:00 PM',
      note: 'Friday Music Night',
    },
  ],
  saturday: {
    title: 'DJ Karaoke with Kelsey',
    detail: 'Every Saturday night in the main bar · All requests welcome',
    time: '6:00 PM – 9:00 PM',
  },
} as const;

export const PROMOTION_OFFERS = {
  headline: 'Holidays Gift Card Special',
  subline:
    'Enjoy your holiday with family and friends—pick up a gift card at Tavern on 3 or order online.',
  availability: 'Available only at Tavern on 3',
  validity: 'Offer valid till Dec 31, 2026',
  terms:
    "Terms & Conditions: Cannot be combined with any other offer, coupon, or voucher.",
  tiers: [
    {
      id: '50' as const,
      label: 'Holiday Bonus Tier 1',
      buyAmount: '$50',
      bonusAmount: '$10',
      totalValue: '$60',
      description: 'Buy a $50 gift card and receive an extra $10 bonus.',
    },
    {
      id: '100' as const,
      label: 'Holiday Bonus Tier 2',
      buyAmount: '$100',
      bonusAmount: '$25',
      totalValue: '$125',
      description: 'Buy a $100 gift card and receive an extra $25 bonus.',
    },
  ],
} as const;
