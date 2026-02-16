// ===== BOSPHORUS RESTAURANT COMPLETE MENU DATA =====
const menuData = [
  {
    id: 'breakfast', title: 'Breakfast', icon: '🍳', items: [
      { name: 'Breakfast Plate', price: 54, desc: 'Feta, mozzarella, olives, butter, honey, jam, salami, sausage, pancake, fries, egg, fruit, juice & unlimited tea' },
      { name: 'English Breakfast', price: 45, desc: 'Sausage, mushrooms, baked beans, egg, pastries, grilled tomatoes, hash brown, juice, tea/coffee & fruit' },
      { name: 'Continental Breakfast', price: 40, desc: 'Assorted pastries, condiments, fresh fruit, juice & beverage' },
      { name: 'Menemen', price: 35, desc: 'Eastern Turkish style egg, tomato, green pepper & special spices' },
      { name: 'Choice of Omelet', price: 30, desc: 'Eggs served with tomato, cucumber & French fries' },
      { name: 'Gozleme', price: 29, desc: 'Turkish flatbread with minced meat' },
      { name: 'Soup of Today', price: 22, desc: 'Please ask waiters for today\'s soup' },
    ]
  },
  {
    id: 'starters', title: 'Starters & Appetizers', icon: '🥗', items: [
      { name: 'Bosphorus Special', price: 45, desc: 'Lettuce, tomatoes, smoked chicken & avocado' },
      { name: 'Chinese Shrimps Spring Rolls', price: 55, desc: 'With soy sauce & French fries' },
      { name: 'Combo Basket', price: 52, desc: 'Spring rolls, sausage, fries, onion rings & chicken fingers' },
      { name: 'Crispy Chicken Fingers', price: 45, desc: 'Crispy breaded chicken strips' },
      { name: 'Chinese Chicken Spring Rolls (7pcs)', price: 41, desc: 'With soy sauce & French fries' },
      { name: 'Fried/Grilled Calamari', price: 40, desc: 'Served with tartar sauce' },
      { name: 'Chicken & Egg White Salad', price: 35, desc: 'Please ask waiters' },
      { name: 'Beef Spring Rolls', price: 25, desc: 'Crispy beef-filled spring rolls' },
      { name: 'Cheese Spring Rolls (7pcs)', price: 23, desc: 'Crispy cheese-filled pastry rolls' },
      { name: 'Vegetable Spring Rolls (7pcs)', price: 23, desc: 'Crispy vegetable-filled rolls' },
      { name: 'Chicken Nugget (7pcs)', price: 22, desc: 'Golden crispy chicken nuggets' },
      { name: 'French Fries', price: 20, desc: 'Classic golden fries' },
      { name: 'Yam Chips', price: 20, desc: 'Crispy fried yam chips' },
      { name: 'Mini Beef Pitta', price: 18, desc: 'Turkish pizza with minced meat' },
    ]
  },
  {
    id: 'soups', title: 'Soups', icon: '🍲', items: [
      { name: 'Sea Food Soup', price: 60, desc: 'Grilled calamari, grouper & prawns in vegetable consommé' },
      { name: 'Chicken & Corn Soup', price: 30, desc: 'Diced chicken cooked in creamy corn soup' },
      { name: 'Soup of Today', price: 22, desc: 'Please ask waiters for today\'s selection' },
    ]
  },
  {
    id: 'salads', title: 'Salads', icon: '🥬', items: [
      { name: 'Tuna Salad', price: 49, desc: 'Herbs, tuna, tomato, cucumber, pickle, capers, onions, sweetcorn & island sauce' },
      { name: 'Beef Salad', price: 48, desc: 'Beef with lettuce, tomato, cucumber, onion & special sauce' },
      { name: 'Grilled Chicken Salad', price: 48, desc: 'Herbs, grilled chicken, Mexican beans, tomato, mushroom, pepper & sweetcorn' },
      { name: 'Classic Caesar Salad', price: 48, desc: 'Iceberg, chicken, croutons, parmesan & Caesar sauce' },
      { name: 'Avocado Salad', price: 48, desc: 'Herbs, avocado, tomato, cucumber, green pepper & thyme' },
      { name: 'Mediterranean Salad', price: 45, desc: 'Herbs, cheese, sweetcorn, olives, tomato, cucumber & special sauce' },
      { name: 'Greek Salad', price: 45, desc: 'Herbs, cheese, sweetcorn, olives, tomato, cucumber & special sauce' },
      { name: 'Shepherd Salad', price: 41, desc: 'Fresh herbs, tomato, cucumber & onion' },
    ]
  },
  {
    id: 'mains', title: 'Main Course', icon: '🍽️', subcategories: [
      {
        sub: 'Rice Dishes', items: [
          { name: 'Sea Food Fried Rice', price: 70, desc: 'Rice, shrimps, calamari, grouper, vegetables, soy sauce, garlic & ginger' },
          { name: 'Sea Food Thai Rice', price: 70, desc: 'Stir fried fish fillet, octopus, prawns & lobster in hot basil garlic chilli' },
          { name: 'Assorted Jollof/Fried Rice', price: 45, desc: 'Shredded beef & chicken, vegetables in delicious rice' },
          { name: 'Chicken Thai Rice', price: 45, desc: 'Stir fried chicken rice. Spicy or non-spicy' },
          { name: 'Beef Thai Rice', price: 45, desc: 'Stir fried beef. Spicy or non-spicy' },
          { name: 'Vegetable Thai Rice', price: 35, desc: 'Stir fried vegetables in basil garlic chilli' },
          { name: 'Plain Rice', price: 13, desc: 'Steamed white rice' },
        ]
      },
      {
        sub: 'Fish & Seafood', items: [
          { name: 'Sea Food Platter (For 4)', price: 359, desc: 'Shrimps, calamari, lobster, grouper, prawns, salad, rice, potato & sauce' },
          { name: 'Tiger Prawns (2pcs)', price: 85, desc: 'Grilled tiger prawns in lemon butter sauce with rice or potatoes' },
          { name: 'Grouper', price: 74, desc: 'Pan fried on grilled tomato, green pepper & onion with rice or potato' },
          { name: 'Sea/River Prawns', price: 74, desc: 'Grilled with garlic butter or basil tomato sauce with rice/chips' },
          { name: 'Cassava/Red Fish', price: 70, desc: 'Grilled cassava/red fish with yam chips & sauce' },
          { name: 'Shrimps in Clayplate', price: 69, desc: 'Shrimps in special clay pot preparation' },
          { name: 'Fish and Chips', price: 68, desc: 'Fried fillet in batter with chips & tartar sauce' },
          { name: 'Pan Grilled Whole Grouper', price: 60, desc: 'Pan grilled grouper in lemon butter sauce with potatoes' },
          { name: 'Tilapia Fillet', price: 33, desc: 'Grilled fillet with chips, rice & seasonal vegetables' },
        ]
      },
      {
        sub: 'Chicken & Meat', items: [
          { name: 'Grilled Lamb Chop', price: 80, desc: 'Served with black pepper corn sauce & potato wedge' },
          { name: 'Steak in Honey Mustard Sauce', price: 75, desc: 'Grilled steak served with vegetables' },
          { name: 'Chicken Curry', price: 75, desc: 'Dice chicken cooked Indian style with chapatti' },
          { name: 'Surf and Turf', price: 70, desc: 'Grilled steak, prawns & chicken on tagliatelle' },
          { name: 'Mushroom Steak', price: 63, desc: 'Beef fillet in mushroom sauce with rice, mashed potato or fries' },
          { name: 'Combo Fajita', price: 62, desc: 'Soft chicken & steak with fresh vegetables & special sauce in hot pan' },
          { name: 'Pepper Steak', price: 62, desc: 'Beef fillet grilled in pepper sauce with rice, potato or fries' },
          { name: 'Beef Quesadilla', price: 62, desc: 'Mexican beef quesadilla with peppers, onions & mozzarella' },
          { name: 'Chicken Fajita', price: 60, desc: 'Chicken breast & fresh vegetables with special sauce in hot pan' },
          { name: 'Chicken Schnitzel', price: 59, desc: 'Breaded chicken breast with spices, fried & served with chips' },
          { name: 'Barbeque Chicken', price: 59, desc: 'Boneless thigh in green pepper, tomato & BBQ sauce with rice' },
          { name: 'Chicken Quesadilla', price: 59, desc: 'Mexican style with peppers, onions & mozzarella cheese' },
        ]
      }
    ]
  },
  {
    id: 'turkish', title: 'Turkish Specials', icon: '🇹🇷', items: [
      { name: 'Full Chicken', price: 78, desc: 'With rice & French fries' },
      { name: 'Lamb Oven', price: 70, desc: '100% lamb, 18hrs slow-cooked in firewood oven' },
      { name: 'Mushroom Steak', price: 67, desc: 'With baked potato, plain rice, grilled tomato, pepper & onion' },
      { name: 'Fajita', price: 63, desc: 'Soft steak & fresh vegetables with special sauce in hot pan' },
      { name: 'Half Chicken', price: 45, desc: 'With rice & French fries' },
    ]
  },
  {
    id: 'kebabs', title: 'Turkish Kebabs', icon: '🥩', subcategories: [
      {
        sub: 'Individual Kebabs', items: [
          { name: 'Sac Tava Beef', price: 59, desc: 'Sautéed meat on thin pan with tomato, pepper & spices, rice & lavash bread' },
          { name: 'Sac Tava Chicken', price: 58, desc: 'Sautéed chicken on thin pan with tomato, pepper & spices, rice & lavash bread' },
          { name: 'Lamb Shish', price: 57, desc: 'Charcoal grilled mutton skewers with fries, rice & salad' },
          { name: 'Beef Saslik', price: 56, desc: 'Charcoal grilled beef fillet with rice, fries & salad' },
          { name: 'Humus Kibabi', price: 56, desc: 'Hummus with lamb shish or adana kebab' },
          { name: 'Adana Kebab', price: 54, desc: 'Charcoal grilled minced beef & mutton with rice, fries & salad' },
          { name: 'Meatball', price: 49, desc: 'With tomato sour bread, grilled tomato, pepper & butter sauce' },
        ]
      },
      {
        sub: 'Mixed Kebab Platters', items: [
          { name: 'Mixed Kebab For 6', price: 330, desc: 'Lahmacun, 2× adana, 2× chicken wings, 2× beef saslik, 2× chicken kebab' },
          { name: 'Mixed Kebab For 4', price: 220, desc: 'Lahmacun, adana, beef saslik, chicken kebab' },
          { name: 'Mixed Kebab For 2', price: 150, desc: 'Lahmacun, adana, beef saslik & chicken wings' },
        ]
      }
    ]
  },
  {
    id: 'pizza', title: 'Pizza & Pita', icon: '🍕', subcategories: [
      {
        sub: 'Pizza', items: [
          { name: 'Barbeque Pizza', price: 57, desc: 'Tomato sauce, mozzarella, chicken, caramelized onion & BBQ sauce' },
          { name: 'La Turca Pizza', price: 56, desc: 'Tomato sauce, mozzarella, beef sausage, olives, peppers & mushroom' },
          { name: 'Vegetable Pizza', price: 53, desc: 'Tomato sauce, mozzarella, ricotta, olives, green pepper & oregano' },
          { name: 'Tuna Pizza', price: 52, desc: 'Tomato sauce, mozzarella, tuna, green olive, sweetcorn & red onion' },
          { name: 'Beef Pizza', price: 49, desc: 'Beef, green pepper, tomatoes & cheese' },
          { name: 'Margherita Pizza', price: 47, desc: 'Tomato sauce, mozzarella, oregano & olive' },
        ]
      },
      {
        sub: 'Pita & Lahmacun', items: [
          { name: 'Kawuma Beef Pita', price: 49, desc: 'Sautéed cubed beef pita' },
          { name: 'Beef Kavurma Pita', price: 48, desc: 'Sautéed cubed beef with cheese & one egg' },
          { name: 'Turkish Pita', price: 47, desc: 'Traditional wood-fired pita' },
          { name: 'Beef Pita', price: 45, desc: 'Beef-filled Turkish pita bread' },
          { name: 'Cheese Pita', price: 43, desc: 'Pita with cheese baked in wood fire oven' },
          { name: 'Lahmacun (2pcs)', price: 43, desc: 'Soft minced lamb, green pepper, tomatoes & parsley' },
          { name: 'Lahmacun (1pc)', price: 20, desc: 'Single piece Turkish pizza' },
        ]
      }
    ]
  },
  {
    id: 'pasta', title: 'Pasta', icon: '🍝', items: [
      { name: 'Sea Food Pasta', price: 80, desc: 'Shrimps, calamari & grouper in creamy cheese' },
      { name: 'Salmon Pasta', price: 70, desc: 'With cream sauce, parsley, green pepper, tomato & parmesan' },
      { name: 'Fettuccine Shrimps', price: 62, desc: 'Shrimp, pepper, tomato, garlic sauce & parmesan' },
      { name: 'Tuna Penne', price: 53, desc: 'With cream sauce, parsley, green pepper & parmesan' },
      { name: 'Fettuccine Alfredo', price: 52, desc: 'Mushroom, chicken, pepper, tomato, garlic sauce & parmesan' },
      { name: 'Spaghetti Bolognese', price: 49, desc: 'Minced beef in tomato, carrots & spices' },
      { name: 'Fettuccine Vegetable', price: 49, desc: 'Vegetables, pepper, carrot, corn, squash & parmesan' },
      { name: 'Spaghetti Napoletano', price: 47, desc: 'Minced meat with tomato, onion, pepper, olives & parmesan' },
      { name: 'Penne Arabiata', price: 46, desc: 'Dense tomato sauce, black olive & parmesan' },
    ]
  },
  {
    id: 'burgers', title: 'Burgers, Wraps & Sandwiches', icon: '🍔', subcategories: [
      {
        sub: 'Burgers', items: [
          { name: 'Shrimps Burger', price: 58, desc: 'With French fries & sauce' },
          { name: 'Cheeseburger', price: 46, desc: 'Beef patty topped with cheese & French fries' },
          { name: 'Hamburger', price: 45, desc: 'Beef patty grilled to taste with French fries' },
          { name: 'Chicken Burger', price: 44, desc: 'Chicken patty grilled with French fries' },
        ]
      },
      {
        sub: 'Wraps', items: [
          { name: 'Chicken Wrap', price: 70, desc: 'With fries. Spicy or non-spicy' },
          { name: 'Beef Wrap', price: 50, desc: 'With fries. Spicy or non-spicy' },
          { name: 'Vegetable Wrap', price: 42, desc: 'With fries. Spicy or non-spicy' },
        ]
      },
      {
        sub: 'Sandwiches', items: [
          { name: 'Bosphorus Clubhouse Sandwich', price: 45, desc: 'Bread, steak, chicken, tomato, egg & vegetables with fries' },
          { name: 'Club Sandwich', price: 40, desc: 'Bread, lettuce, chicken, egg, cheese & vegetables with fries' },
          { name: 'Beef Sandwich', price: 39, desc: 'Grilled beef, lettuce, pickles with fries' },
          { name: 'Tuna Sandwich', price: 39, desc: 'Tuna, onion, tomato, pickle, sweetcorn, lettuce & capers with fries' },
          { name: 'Chicken Sandwich', price: 37, desc: 'Grilled chicken, lettuce, pickles & BBQ sauce with fries' },
          { name: 'Vegetarian Sandwich', price: 35, desc: 'Feta, mozzarella, lettuce, tomato & cucumber with fries' },
        ]
      }
    ]
  },
  {
    id: 'desserts', title: 'Desserts & Sweets', icon: '🍮', items: [
      { name: 'Apple Crumble', price: 35, desc: 'Warm baked apple crumble' },
      { name: 'Chocolate Fondant', price: 35, desc: 'Warm cake with molten chocolate center' },
      { name: 'Bosphorus Special Cone Ice Cream', price: 35, desc: 'Our signature cone ice cream' },
      { name: 'Rice Pudding', price: 34, desc: 'Traditional creamy Turkish sütlaç' },
      { name: 'Fruit Platter', price: 30, desc: 'Assortment of fresh seasonal fruits' },
      { name: 'Cheese Cake', price: 27, desc: 'Classic creamy cheesecake' },
      { name: 'Chocolate Soufflé Ice Cream', price: 27, desc: 'Warm soufflé with ice cream' },
      { name: 'Black Forest Cake', price: 23, desc: 'Classic chocolate & cherry layered cake' },
      { name: 'Ice Cream (3 Balls)', price: 22, desc: 'Choose your flavors' },
      { name: 'Turta', price: 20, desc: 'Traditional Turkish tart' },
    ]
  },
  {
    id: 'extras', title: 'Extras & Sides', icon: '➕', items: [
      { name: 'Mashed Potato', price: 20, desc: 'Creamy mashed potatoes' },
      { name: 'Extra Prawns', price: 20, desc: 'Add prawns to any dish' },
      { name: 'Stir Fry Vegetables', price: 15, desc: 'Mixed stir-fried vegetables' },
      { name: 'Sauté Potato', price: 15, desc: 'Pan-fried potatoes' },
      { name: 'Potato Wedge', price: 15, desc: 'Seasoned potato wedges' },
      { name: 'Extra Cheese', price: 10, desc: 'Add cheese to any dish' },
      { name: 'Extra Chicken', price: 10, desc: 'Add chicken to any dish' },
      { name: 'Extra Avocado', price: 10, desc: 'Fresh sliced avocado' },
      { name: 'Extra Beef', price: 10, desc: 'Add beef to any dish' },
    ]
  },
  {
    id: 'beverages', title: 'Beverages', icon: '🥤', subcategories: [
      {
        sub: 'Cold Drinks', items: [
          { name: 'Red Bull', price: 25, desc: 'Energy drink' },
          { name: 'Alvaro', price: 15, desc: 'Refreshing malt drink' },
          { name: 'Coca Cola', price: 15, desc: 'Classic cola' },
          { name: 'Fanta', price: 15, desc: 'Orange soda' },
          { name: 'Sprite', price: 15, desc: 'Lemon-lime soda' },
          { name: 'Malt', price: 15, desc: 'Non-alcoholic malt drink' },
          { name: 'Lemon Ice Tea', price: 15, desc: 'Chilled lemon iced tea' },
          { name: 'Peach Iced Tea', price: 15, desc: 'Chilled peach iced tea' },
          { name: 'Ayran', price: 10, desc: 'Traditional Turkish yogurt drink' },
          { name: 'Sparkling Water', price: 10, desc: 'Carbonated mineral water' },
          { name: 'Water', price: 5, desc: 'Still mineral water' },
        ]
      },
      {
        sub: 'Hot Drinks', items: [
          { name: 'Caffe Americano', price: 60, desc: 'Rich espresso with hot water' },
          { name: 'Cappuccino', price: 60, desc: 'Espresso with steamed milk foam' },
          { name: 'Caramel Latte', price: 60, desc: 'Espresso with caramel & steamed milk' },
          { name: 'Espresso', price: 60, desc: 'Single shot espresso' },
          { name: 'Espresso Macchiato', price: 58, desc: 'Espresso with a dash of milk foam' },
          { name: 'Ice Coffee', price: 58, desc: 'Chilled coffee drink' },
          { name: 'Cinnamon Latte', price: 48, desc: 'Espresso with cinnamon & steamed milk' },
          { name: 'Turkish Coffee', price: 40, desc: 'Rich unfiltered coffee in copper cezve' },
          { name: 'Ginger Tea', price: 38, desc: 'Fresh ginger herbal infusion' },
          { name: 'Black Tea Cup', price: 15, desc: 'Classic black tea' },
        ]
      },
      {
        sub: 'Cocktails & Mocktails', items: [
          { name: 'Banana Star', price: 95, desc: 'Pineapple, orange, coconut juice, turmeric, mint, lemon & banana' },
          { name: 'Miss Green', price: 95, desc: 'Kiwi fruit, cucumber syrup, sliced cucumber & water' },
          { name: 'Raspberry Cocktail', price: 80, desc: 'Juice, honey, mint & raspberry' },
          { name: 'Bahama Pineapple Shake', price: 80, desc: 'Pistachio ice cream, pineapple juice & vanilla ice cream' },
          { name: 'Bosphorus Special Drink', price: 65, desc: 'Blue raspberry & passion fruit smoothie with strawberry ice cream' },
          { name: 'Blue Energy', price: 65, desc: 'Blue raspberry syrup & Red Bull energy drink' },
          { name: 'Honey Moon', price: 65, desc: 'Honey, fresh lemon, orange & apple juice' },
          { name: 'Hot and Spice', price: 65, desc: 'Fresh pineapple juice, chopped pineapple & ginger' },
          { name: 'Coconut Cocktail', price: 65, desc: 'Piña colada syrup, coconut fruit & pineapple milk' },
          { name: 'Cina Apple', price: 65, desc: 'Cinnamon syrup, apple syrup & milk' },
          { name: 'After 5', price: 65, desc: 'Mint cream & fresh lemon juice' },
          { name: 'San Francisco', price: 37, desc: 'Orange, pineapple, lemon, grape juice & coconut water' },
          { name: 'Virgin Mojito', price: 37, desc: 'Lime, mint & soda — refreshingly cool' },
          { name: 'Pink Lips', price: 37, desc: 'Passion fruit juice & coconut water' },
          { name: 'Blue Hawaii', price: 37, desc: 'Pineapple, coconut juice & blue curaçao syrup' },
        ]
      },
      {
        sub: 'Fresh Juices', items: [
          { name: 'Fresh Orange Juice', price: 37, desc: 'Freshly squeezed oranges' },
          { name: 'Fresh Pineapple Juice', price: 37, desc: 'Freshly pressed pineapple' },
          { name: 'Fresh Watermelon Juice', price: 37, desc: 'Sweet & refreshing watermelon' },
          { name: 'Fresh Lemonade', price: 37, desc: 'Freshly squeezed lemonade' },
        ]
      },
      {
        sub: 'Smoothies', items: [
          { name: 'Raspberry Smoothie', price: 47, desc: 'Blended raspberry smoothie' },
          { name: 'Banana Smoothie', price: 47, desc: 'Creamy banana blend' },
          { name: 'Passion Smoothie', price: 47, desc: 'Tropical passion fruit blend' },
          { name: 'Kiwi Smoothie', price: 47, desc: 'Fresh kiwi blend' },
          { name: 'Mango Smoothie', price: 47, desc: 'Tropical mango blend' },
          { name: 'Strawberry Smoothie', price: 47, desc: 'Fresh strawberry blend' },
          { name: 'Coconut Smoothie', price: 47, desc: 'Creamy coconut blend' },
          { name: 'Cinnamon Smoothie', price: 47, desc: 'Warm cinnamon spiced blend' },
        ]
      },
      {
        sub: 'Milkshakes', items: [
          { name: 'Chocolate Milkshake', price: 80, desc: 'Rich chocolate ice cream shake' },
          { name: 'Vanilla Milkshake', price: 80, desc: 'Classic creamy vanilla shake' },
          { name: 'Coconut Milkshake', price: 80, desc: 'Tropical coconut shake' },
          { name: 'Banana Milkshake', price: 80, desc: 'Creamy banana shake' },
          { name: 'Mango Milkshake', price: 80, desc: 'Tropical mango shake' },
          { name: 'Kiwi Milkshake', price: 80, desc: 'Fresh kiwi shake' },
          { name: 'Raspberry Milkshake', price: 80, desc: 'Berry raspberry shake' },
          { name: 'Strawberry Milkshake', price: 60, desc: 'Fresh strawberry shake' },
          { name: 'Passion Milkshake', price: 50, desc: 'Tropical passion fruit shake' },
        ]
      }
    ]
  },
  {
    id: 'shisha', title: 'Shisha', icon: '💨', items: [
      { name: 'Special Shisha', price: 50, desc: 'Premium with more flavour options' },
      { name: 'Regular Shisha', price: 42, desc: 'Classic shisha experience' },
    ]
  }
];

// ===== GROUP PACKAGES =====
const packages = [
  {
    name: 'Gold Package',
    price: 'GH₵343 per head',
    details: [
      'Starter: Coleslaw with Bread',
      'Main: Shish, Beef Shashlik, Chicken Thigh, Meatball — with fried rice, chips, salad & shito',
      'Drinks: 1 soft drink, 1 smoothie/cocktail/mocktail, 1 water'
    ]
  },
  {
    name: 'Diamond Package',
    price: 'GH₵428 per head',
    details: [
      'Starter: Coleslaw with Bread',
      'Salad: Any salad from menu (1 for 4 people)',
      'Main: Mixed Kebab, Adana, Wings, Chicken Shish, Beef Shashlik, Thigh, Meatball — unlimited rice, chips, salad & shito',
      'Dessert: Any dessert + free birthday cake + fruit platter',
      'Drinks: Soft drink, smoothie, cocktail, mocktail & water'
    ]
  }
];

// ===== CART =====
let cart = {};
function addToCart(n, p) { cart[n] ? cart[n].qty++ : cart[n] = { price: p, qty: 1 }; updateUI(); showToast(`${n} added`); }
function removeFromCart(n) { if (cart[n]) { cart[n].qty--; if (cart[n].qty <= 0) delete cart[n]; } updateUI(); }
function deleteFromCart(n) { delete cart[n]; updateUI(); }
function getCount() { return Object.values(cart).reduce((s, i) => s + i.qty, 0); }
function getTotal() { return Object.values(cart).reduce((s, i) => s + i.price * i.qty, 0); }

function updateUI() {
  const fab = document.getElementById('cartFab'), badge = document.getElementById('cartBadge'), c = getCount();
  c > 0 ? (fab.classList.remove('hidden'), badge.textContent = c) : fab.classList.add('hidden');
  document.querySelectorAll('.menu-item').forEach(el => {
    const n = el.dataset.name, r = el.querySelector('.item-right'), p = parseFloat(el.dataset.price);
    const ob = r.querySelector('.add-btn'), oq = r.querySelector('.qty-controls');
    if (ob) ob.remove(); if (oq) oq.remove();
    if (cart[n]) {
      const d = document.createElement('div'); d.className = 'qty-controls';
      d.innerHTML = `<button class="qty-btn" onclick="removeFromCart('${n.replace(/'/g, "\\'")}')">−</button><span class="qty-num">${cart[n].qty}</span><button class="qty-btn" onclick="addToCart('${n.replace(/'/g, "\\'")}',${p})">+</button>`;
      r.appendChild(d);
    } else {
      const b = document.createElement('button'); b.className = 'add-btn'; b.textContent = '+';
      b.onclick = () => addToCart(n, p); r.appendChild(b);
    }
  });
  renderCart();
}

function renderCart() {
  const ci = document.getElementById('cartItems'), e = Object.entries(cart);
  if (!e.length) { ci.innerHTML = '<div class="cart-empty">Your order is empty.<br>Browse the menu to add items!</div>'; document.getElementById('cartFooter').style.display = 'none'; return; }
  document.getElementById('cartFooter').style.display = 'block';
  ci.innerHTML = e.map(([n, i]) => `<div class="cart-item"><div><div class="cart-item-name">${n}</div><div class="cart-item-detail">GH₵${i.price} × ${i.qty}</div></div><div style="display:flex;align-items:center"><span class="cart-item-price">GH₵${i.price * i.qty}</span><button class="cart-remove" onclick="deleteFromCart('${n.replace(/'/g, "\\'")}')">✕</button></div></div>`).join('');
  document.getElementById('cartTotal').textContent = `GH₵${getTotal()}`;
}

function openCart() { document.getElementById('cartOverlay').classList.add('open'); document.getElementById('cartDrawer').classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeCart() { document.getElementById('cartOverlay').classList.remove('open'); document.getElementById('cartDrawer').classList.remove('open'); document.body.style.overflow = ''; }

function sendWhatsAppOrder() {
  const e = Object.entries(cart); if (!e.length) return;
  let m = "Hello, I'd like to place an order from Bosphorus Restaurant & Cafe. My order is:\n\n";
  e.forEach(([n, i]) => { m += `• ${n} × ${i.qty} — GH₵${i.price * i.qty}\n`; });
  m += `\n*Total: GH₵${getTotal()}*\n\nThank you!`;
  window.open(`https://wa.me/233502131893?text=${encodeURIComponent(m)}`, '_blank');
}

function showToast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 1600); }

// ===== SEARCH =====
function setupSearch() {
  const input = document.getElementById('searchInput');
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    document.querySelectorAll('.menu-item').forEach(el => {
      const name = el.dataset.name.toLowerCase(), desc = (el.querySelector('.item-desc')?.textContent || '').toLowerCase();
      el.classList.toggle('hidden', q && !name.includes(q) && !desc.includes(q));
    });
    document.querySelectorAll('.category-section').forEach(sec => {
      const visible = sec.querySelectorAll('.menu-item:not(.hidden)').length;
      sec.style.display = q && !visible ? 'none' : '';
    });
  });
}

// ===== RENDER =====
function createItem(item) {
  const d = document.createElement('div'); d.className = 'menu-item'; d.dataset.name = item.name; d.dataset.price = item.price;
  d.innerHTML = `<div class="item-info"><div class="item-name">${item.name}</div>${item.desc ? `<div class="item-desc">${item.desc}</div>` : ''}</div><div class="item-right"><span class="item-price">GH₵${item.price}</span><button class="add-btn" onclick="addToCart('${item.name.replace(/'/g, "\\'")}',${item.price})">+</button></div>`;
  return d;
}

// Category background images (Unsplash - free for commercial use)
const categoryImages = {
  breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=70',
  starters: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=800&q=70',
  soups: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=70',
  salads: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=70',
  mains: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=70',
  turkish: 'https://images.unsplash.com/photo-1599458252573-56ae36120de1?w=800&q=70',
  kebabs: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=70',
  pizza: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=70',
  pasta: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=70',
  burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=70',
  desserts: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=70',
  extras: 'https://images.unsplash.com/photo-1630384060421-cb20aeb56983?w=800&q=70',
  beverages: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&q=70',
  shisha: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=800&q=70',
  packages: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=70',
};

function renderMenu() {
  const c = document.getElementById('menuContainer'), nav = document.getElementById('categoryNav');
  menuData.forEach(cat => {
    const a = document.createElement('a'); a.href = `#${cat.id}`; a.textContent = cat.title; nav.appendChild(a);
    const sec = document.createElement('section'); sec.className = 'category-section'; sec.id = cat.id;
    const bgImg = categoryImages[cat.id] || '';
    const bgClass = bgImg ? ' has-bg' : '';
    const bgStyle = bgImg ? ` style="background-image:url('${bgImg}')"` : '';
    sec.innerHTML = `<div class="category-header${bgClass}"${bgStyle}><span class="cat-icon">${cat.icon}</span><h2>${cat.title}</h2></div>`;
    if (cat.subcategories) {
      cat.subcategories.forEach(sub => {
        const st = document.createElement('div'); st.className = 'subcategory-title'; st.textContent = sub.sub; sec.appendChild(st);
        sub.items.forEach(i => sec.appendChild(createItem(i)));
      });
    } else { cat.items.forEach(i => sec.appendChild(createItem(i))); }
    c.appendChild(sec);
  });

  // Group Packages section
  const pa = document.createElement('a'); pa.href = '#packages'; pa.textContent = 'Packages'; nav.appendChild(pa);
  const ps = document.createElement('section'); ps.className = 'category-section'; ps.id = 'packages';
  const pkgBg = categoryImages.packages || '';
  ps.innerHTML = `<div class="category-header has-bg" style="background-image:url('${pkgBg}')"><span class="cat-icon">🎉</span><h2>Group Reservation Packages</h2></div>`;
  packages.forEach(pkg => {
    const card = document.createElement('div'); card.className = 'package-card';
    card.innerHTML = `<h4>${pkg.name}</h4><div class="pkg-price">${pkg.price}</div><ul>${pkg.details.map(d => `<li>${d}</li>`).join('')}</ul>`;
    ps.appendChild(card);
  });
  c.appendChild(ps);
}

function setupScrollSpy() {
  const secs = document.querySelectorAll('.category-section'), links = document.querySelectorAll('.category-nav a');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const al = document.querySelector(`.category-nav a[href="#${e.target.id}"]`);
        if (al) { al.classList.add('active'); al.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); }
      }
    });
  }, { rootMargin: '-70px 0px -60% 0px', threshold: 0.1 });
  secs.forEach(s => obs.observe(s));
}

function generateQR() {
  if (typeof QRCode !== 'undefined') {
    const c = document.getElementById('qrContainer'); c.innerHTML = '';
    new QRCode(c, { text: 'https://0boy1122.github.io/bosphorus-order/', width: 170, height: 170, colorDark: '#1a0f08', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderMenu(); updateUI(); setupSearch(); setupScrollSpy(); setTimeout(generateQR, 500);
  document.getElementById('cartFab').addEventListener('click', openCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('whatsappBtn').addEventListener('click', sendWhatsAppOrder);
});
