// Real menu data for Ember Grill House.
export const MENU = [
  // PIZZA (sizes: Small/Medium/Large/X-Large where available)
  {id:1,name:"Chicken Tikka Pizza",cat:"Pizza",desc:"chicken tikka, onion, olives",icon:"pizza",sizes:{Small:600,Medium:900,Large:1300,"X-Large":1800}},
  {id:2,name:"Chicken Fajita Pizza",cat:"Pizza",desc:"chicken fajita, onion, bell pepper",icon:"pizza",sizes:{Small:600,Medium:900,Large:1300,"X-Large":1800}},
  {id:3,name:"Malai Boti Pizza",cat:"Pizza",desc:"malai boti, onion, tomato, olives",icon:"pizza",img:"/images/malai-boti-pizza.jpg",sizes:{Small:650,Medium:950,Large:1350,"X-Large":1850},featured:true},
  {id:4,name:"Chicken Supreme Pizza",cat:"Pizza",desc:"tikka, fajita, sausages, onion, tomato, bell pepper, mushroom, jalapeno",icon:"pizza",sizes:{Small:650,Medium:950,Large:1350,"X-Large":1850}},
  {id:5,name:"Legend Ranch Pizza",cat:"Pizza",desc:"minced beef, veggies, sauces",icon:"pizza",sizes:{Small:600,Medium:900,Large:1300,"X-Large":1800}},
  {id:6,name:"Margherita Pizza",cat:"Pizza",desc:"tomato puree, cheese",icon:"pizza",sizes:{Small:700,Medium:1000,Large:1400,"X-Large":1900}},
  {id:7,name:"Veggie Lover Pizza",cat:"Pizza",desc:"onion, tomato, bell pepper, olives, jalapeno, mushroom",icon:"pizza",sizes:{Small:500,Medium:800,Large:1200,"X-Large":1700}},
  {id:8,name:"Chicken Pepperoni Pizza",cat:"Pizza",desc:"pepperoni, tomato puree, cheese",icon:"pizza",sizes:{Small:600,Medium:900,Large:1300,"X-Large":1800}},
  {id:9,name:"Beef Pepperoni Pizza",cat:"Pizza",desc:"pepperoni, tomato puree, cheese",icon:"pizza",sizes:{Small:650,Medium:950,Large:1350,"X-Large":1850}},
  {id:10,name:"Crown Kebab Crust",cat:"Pizza",desc:"add to any flavor of your choice",icon:"pizza",sizes:{Large:1900,"X-Large":2500}},
  {id:11,name:"Stuffed Cheese Crust",cat:"Pizza",desc:"add to any flavor of your choice",icon:"pizza",sizes:{Large:1700,"X-Large":2300}},
  {id:12,name:"Neapolitan Pizza",cat:"Pizza",desc:"tomato puree, cheese, basil leaves",icon:"pizza",sizes:{Medium:1500}},

  // BURGERS
  {id:13,name:"Chicken Patty Burger",cat:"Burgers",desc:"chicken mince patty, lettuce, mayo",icon:"burger",price:300},
  {id:14,name:"Zinger Chicken Burger",cat:"Burgers",desc:"crispy chicken, lettuce, mayo",icon:"burger",price:380},
  {id:15,name:"Mighty Zinger Burger",cat:"Burgers",desc:"2 pieces crispy chicken, cheese, mayo",icon:"burger",img:"/images/mighty-zinger-burger.jpg",price:550,featured:true},
  {id:16,name:"Grilled Chicken Burger",cat:"Burgers",desc:"chicken steak, veggies, sauces",icon:"burger",price:550},
  {id:17,name:"Grilled Beef Burger",cat:"Burgers",desc:"minced beef, veggies, sauces",icon:"burger",price:600},
  {id:18,name:"Beef Smash Burger",cat:"Burgers",desc:"minced beef, cheese, veggies, sauces",icon:"burger",price:700},
  {id:19,name:"Crisp & Grill Burger",cat:"Burgers",desc:"crispy & grill chicken duo",icon:"burger",price:550},
  {id:20,name:"Pizza Chicken Burger",cat:"Burgers",desc:"zinger with pizza topping on top",icon:"burger",price:600},

  // SANDWICHES
  {id:21,name:"Zinger Chicken Sandwich",cat:"Sandwiches",desc:"crispy chicken chunks, mayo",icon:"wrap",price:500},
  {id:22,name:"Chicken Tikka Sandwich",cat:"Sandwiches",desc:"tikka chunks, veggies, special sauce",icon:"wrap",price:500},
  {id:23,name:"Chicken Fajita Sandwich",cat:"Sandwiches",desc:"fajita chicken, veggies, special sauce",icon:"wrap",price:500},
  {id:24,name:"Club Sandwich",cat:"Sandwiches",desc:"shredded chicken, egg, veggies, sauce",icon:"wrap",price:550},
  {id:25,name:"Peri Peri Sandwich",cat:"Sandwiches",desc:"peri peri grill chicken, veggies, sauces",icon:"wrap",price:500},
  {id:26,name:"Grilled Chicken Sandwich",cat:"Sandwiches",desc:"sliced grill steak, veggies, sauces",icon:"wrap",img:"/images/grilled-chicken-sandwich.jpg",price:550,featured:true},

  // WRAPS
  {id:27,name:"Tender Wrap",cat:"Wraps",desc:"crispy chicken tender, veggies, mayo",icon:"wrap",price:450},
  {id:28,name:"Grilled Chicken Wrap",cat:"Wraps",desc:"sliced grilled steak, veggies, sauces",icon:"wrap",price:550},

  // PARATHA ROLLS
  {id:29,name:"Zinger Chicken Paratha Roll",cat:"Paratha Rolls",desc:"crispy chicken, mayo, lettuce",icon:"wrap",price:400},
  {id:30,name:"Tikka Boti Paratha Roll",cat:"Paratha Rolls",desc:"tikka boti, onion, mayo",icon:"wrap",price:400},
  {id:31,name:"Mayo Garlic Paratha Roll",cat:"Paratha Rolls",desc:"tikka boti, garlic sauce, onion",icon:"wrap",price:400},
  {id:32,name:"Malai Cheese Paratha Roll",cat:"Paratha Rolls",desc:"malai boti, mayo, mint sauce, cheese",icon:"wrap",price:450},
  {id:33,name:"Bihari Chicken Paratha Roll",cat:"Paratha Rolls",desc:"bihari boti, onion, mayo",icon:"wrap",price:400},
  {id:34,name:"Chicken Kebab Paratha Roll",cat:"Paratha Rolls",desc:"chicken kebab, onion, mayo",icon:"wrap",price:380},
  {id:35,name:"Beef Kebab Paratha Roll",cat:"Paratha Rolls",desc:"beef kebab, onion, mayo",icon:"wrap",price:400},

  // SHAWARMAS
  {id:36,name:"Chicken Shawarma",cat:"Shawarmas",desc:"juicy chicken, pickle, garlic sauce",icon:"wrap",price:270},
  {id:37,name:"Zinger Chicken Shawarma",cat:"Shawarmas",desc:"crispy chicken, pickle, garlic sauce",icon:"wrap",price:380},
  {id:38,name:"Chicken Platter Shawarma",cat:"Shawarmas",desc:"juicy chicken, pickle, garlic sauce",icon:"wrap",price:450},
  {id:39,name:"Grilled Chicken Shawarma",cat:"Shawarmas",desc:"sliced grill steak, pickle, garlic sauce",icon:"wrap",price:480},

  // FRIES
  {id:40,name:"Masala Fries",cat:"Fries",desc:"special sichuan spice blend",icon:"fries",price:250},
  {id:41,name:"Loaded Fries",cat:"Fries",desc:"chicken chunks, veggies, sauces, cheese",icon:"fries",img:"/images/loaded-fries.jpg",price:600,featured:true},

  // STARTERS
  {id:42,name:"Hot Shots (10 pcs)",cat:"Starters",desc:"crispy bite-sized poppers",icon:"fries",price:300},
  {id:43,name:"Chicken Strips (3 pcs)",cat:"Starters",desc:"golden fried chicken strips",icon:"fries",price:390},
  {id:44,name:"Hot Wings (5 pcs)",cat:"Starters",desc:"spiced, deep-fried chicken wings",icon:"fries",price:350},
  {id:45,name:"Fettucine Alfredo",cat:"Starters",desc:"creamy alfredo pasta",icon:"bowl",price:850},
  {id:46,name:"Vegetable Chowmein",cat:"Starters",desc:"stir-fried noodles, fresh vegetables",icon:"bowl",price:600},
  {id:47,name:"Chicken Chowmein",cat:"Starters",desc:"stir-fried noodles, chicken, vegetables",icon:"bowl",img:"/images/chicken-chowmein.jpg",price:800,featured:true},

  // BBQ (sizes: 0.25kg / 0.50kg / 1kg where available)
  {id:48,name:"Chicken Tikka Boti",cat:"BBQ",desc:"charcoal-grilled, classic marinade",icon:"skewer",sizes:{"0.25kg":380,"0.5kg":750,"1kg":1500}},
  {id:49,name:"Irani Tikka Boti",cat:"BBQ",desc:"charcoal-grilled, Irani spice blend",icon:"skewer",sizes:{"0.25kg":400,"0.5kg":800,"1kg":1600}},
  {id:50,name:"Chicken Achari Tikka Boti",cat:"BBQ",desc:"pickle-spiced marinade",icon:"skewer",sizes:{"0.25kg":390,"0.5kg":780,"1kg":1550}},
  {id:51,name:"Chicken Boneless Tikka Boti",cat:"BBQ",desc:"boneless cuts, char-grilled",icon:"skewer",sizes:{"0.25kg":390,"0.5kg":900,"1kg":1800}},
  {id:52,name:"Chicken Bihari Boti",cat:"BBQ",desc:"roasted spice rub, smoky finish",icon:"skewer",sizes:{"0.25kg":450,"0.5kg":900,"1kg":1800}},
  {id:53,name:"Chicken Malai Boti",cat:"BBQ",desc:"cream-marinated, gentle char",icon:"skewer",sizes:{"0.25kg":450,"0.5kg":950,"1kg":1900}},
  {id:54,name:"Chicken Kasturi Boti",cat:"BBQ",desc:"rich, spiced kasturi marinade",icon:"skewer",sizes:{"0.25kg":480,"0.5kg":1100,"1kg":2200}},
  {id:55,name:"Chicken Sheesh Taouk",cat:"BBQ",desc:"Middle Eastern-style skewers",icon:"skewer",sizes:{"0.25kg":550,"0.5kg":950,"1kg":1900}},
  {id:56,name:"Chicken Kebab",cat:"BBQ",desc:"minced chicken skewers",icon:"skewer",sizes:{"0.25kg":480,"0.5kg":800,"1kg":1600}},
  {id:57,name:"Chicken Reshmi Kebab",cat:"BBQ",desc:"silky, cream-marinated skewers",icon:"skewer",sizes:{"0.25kg":450,"0.5kg":900,"1kg":1800}},
  {id:58,name:"Chicken Cheese Kebab",cat:"BBQ",desc:"cheese-stuffed chicken kebab",icon:"skewer",sizes:{"0.25kg":450,"0.5kg":1100,"1kg":2100}},
  {id:59,name:"Beef Kebab",cat:"BBQ",desc:"minced beef, char-grilled",icon:"skewer",sizes:{"0.25kg":500,"0.5kg":1000,"1kg":2000}},
  {id:60,name:"Mutton Kebab",cat:"BBQ",desc:"minced mutton, char-grilled",icon:"skewer",sizes:{"0.25kg":880,"0.5kg":1750,"1kg":3500}},
  {id:61,name:"Chicken Tikka Piece (Leg/Breast)",cat:"BBQ",desc:"single-piece tikka",icon:"skewer",price:450},
  {id:62,name:"Chicken Tikka White Piece",cat:"BBQ",desc:"single-piece white tikka",icon:"skewer",price:500},
  {id:63,name:"Chicken Kalmi Tikka (per kg)",cat:"BBQ",desc:"priced per kilogram",icon:"skewer",price:2000},
  {id:64,name:"Mutton Champ (per kg)",cat:"BBQ",desc:"priced per kilogram",icon:"skewer",price:4000},
  {id:65,name:"Grilled Fish (per kg)",cat:"BBQ",desc:"priced per kilogram",icon:"skewer",price:1650},
  {id:66,name:"Fish Tikka (per kg)",cat:"BBQ",desc:"priced per kilogram",icon:"skewer",price:2600},

  // NAAN & BREADS
  {id:67,name:"Roti",cat:"Naan & Breads",desc:"classic clay-oven flatbread",icon:"naan",price:20},
  {id:68,name:"Special Whole Wheat Roti",cat:"Naan & Breads",desc:"whole wheat flatbread",icon:"naan",price:30},
  {id:69,name:"Khamiri Roti",cat:"Naan & Breads",desc:"leavened, soft flatbread",icon:"naan",price:30},
  {id:70,name:"Sada Naan",cat:"Naan & Breads",desc:"plain tandoor naan",icon:"naan",price:30},
  {id:71,name:"Kulcha",cat:"Naan & Breads",desc:"soft leavened bread",icon:"naan",price:40},
  {id:72,name:"Roghni Naan",cat:"Naan & Breads",desc:"sesame-topped, slightly rich",icon:"naan",price:90},
  {id:73,name:"Roghni Makhni Naan",cat:"Naan & Breads",desc:"buttered roghni naan",icon:"naan",price:150},
  {id:74,name:"Special Afghani Naan",cat:"Naan & Breads",desc:"large, extra soft naan",icon:"naan",price:180},
  {id:75,name:"Garlic Naan",cat:"Naan & Breads",desc:"roasted garlic topping",icon:"naan",price:90},
  {id:76,name:"Garlic Cheese Naan",cat:"Naan & Breads",desc:"stuffed with cheese and garlic",icon:"naan",price:380},
  {id:77,name:"Kalonji Naan",cat:"Naan & Breads",desc:"nigella seed topping",icon:"naan",price:90},
  {id:78,name:"Special Chicken Cheese Naan",cat:"Naan & Breads",desc:"stuffed with chicken and cheese",icon:"naan",price:480},
  {id:79,name:"Chicken Naan",cat:"Naan & Breads",desc:"stuffed with spiced chicken",icon:"naan",price:350},
  {id:80,name:"Chicken Smoke Grill Naan",cat:"Naan & Breads",desc:"smoked grilled chicken filling",icon:"naan",price:450},
  {id:81,name:"Afghani Paratha",cat:"Naan & Breads",desc:"layered, flaky paratha",icon:"naan",price:120},
  {id:82,name:"Special Beef Cheese Naan",cat:"Naan & Breads",desc:"stuffed with beef and cheese",icon:"naan",img:"/images/special-beef-cheese-naan.jpg",price:600,featured:true},
  {id:83,name:"Beef Naan",cat:"Naan & Breads",desc:"stuffed with spiced beef",icon:"naan",price:450},
  {id:84,name:"Special Alu Naan",cat:"Naan & Breads",desc:"stuffed with spiced potato",icon:"naan",price:120},
  {id:85,name:"Alu Cheese Naan",cat:"Naan & Breads",desc:"potato and cheese filling",icon:"naan",price:270},
  {id:86,name:"Achari Naan",cat:"Naan & Breads",desc:"pickle-spiced naan",icon:"naan",price:150},
  {id:87,name:"Alu Achari Naan",cat:"Naan & Breads",desc:"potato and pickle filling",icon:"naan",price:200},
  {id:88,name:"Alu Cheese Achari Naan",cat:"Naan & Breads",desc:"potato, cheese and pickle filling",icon:"naan",price:350},
  {id:89,name:"Tandoori Paratha",cat:"Naan & Breads",desc:"clay-oven paratha",icon:"naan",price:90},
  {id:90,name:"Tandoori Makhni Paratha",cat:"Naan & Breads",desc:"buttered tandoori paratha",icon:"naan",price:150},
  {id:91,name:"Honey Naan",cat:"Naan & Breads",desc:"sweet honey-glazed naan",icon:"naan",price:350},
  {id:92,name:"Meetha Naan",cat:"Naan & Breads",desc:"sweet naan",icon:"naan",price:200},
  {id:93,name:"Special Nutella Naan",cat:"Naan & Breads",desc:"stuffed with Nutella",icon:"naan",price:380},
  {id:94,name:"Desi Shakar and Sanuf Naan",cat:"Naan & Breads",desc:"jaggery and fennel filling",icon:"naan",price:250},
  {id:95,name:"Cheese Naan",cat:"Naan & Breads",desc:"stuffed with cheese",icon:"naan",price:350},
  {id:96,name:"Pizza Paratha",cat:"Naan & Breads",desc:"paratha with pizza toppings",icon:"naan",price:500},
];

export function smallestPrice(item) {
  if (item.price) return item.price;
  return Math.min(...Object.values(item.sizes));
}

export function defaultSize(item) {
  return item.sizes ? Object.keys(item.sizes)[0] : null;
}
