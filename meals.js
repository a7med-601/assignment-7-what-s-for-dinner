// 1) The data: an array of meal objects (nutrition numbers are rough examples)
const meals = [
  {
    name: "Greek Moussaka", emoji: "🍆", image: "images/moussaka.jpg",
    description: "Traditional layered eggplant casserole with lamb",
    difficulty: "Intermediate", cuisine: "Mediterranean",
    rating: 4.8, reviews: 234, prepTime: 30, cookTime: 60, servings: 4,
    ingredients: ["3 large eggplants, sliced", "500g ground lamb", "400g canned tomatoes", "1 onion, diced", "3 cloves garlic, minced", "500ml béchamel sauce", "100g parmesan cheese", "Cinnamon and oregano", "Olive oil"],
    instructions: ["Salt and roast the eggplant slices", "Cook the onion, garlic and lamb", "Add tomatoes and spices, then simmer", "Layer eggplant and meat, top with béchamel and cheese", "Bake at 180°C until golden"],
    nutrition: ["Calories: 520", "Protein: 30g", "Carbs: 28g", "Fat: 32g"],
    tips: ["Let it rest 15 minutes before cutting"]
  },
  {
    name: "Koshari", emoji: "🍛", image: "images/koshari.jpg",
    description: "Egyptian rice, lentils and pasta with tomato sauce",
    difficulty: "Intermediate", cuisine: "Egyptian",
    rating: 4.9, reviews: 310, prepTime: 20, cookTime: 45, servings: 4,
    ingredients: ["1 cup rice", "1 cup brown lentils", "200g macaroni", "1 cup chickpeas", "2 cups tomato sauce", "3 onions", "Garlic, vinegar and cumin"],
    instructions: ["Boil the lentils halfway", "Cook the rice with the lentils", "Boil the pasta", "Make the sauce and fry the onions", "Serve in layers"],
    nutrition: ["Calories: 600", "Protein: 20g", "Carbs: 110g", "Fat: 9g"],
    tips: ["Dust the onions with flour to make them crispy"]
  },
  {
    name: "Chicken Molokhia", emoji: "🍲", image: "images/molokhia.jpg",
    description: "Garlicky green soup served with chicken and rice",
    difficulty: "Easy", cuisine: "Egyptian",
    rating: 4.7, reviews: 188, prepTime: 15, cookTime: 30, servings: 4,
    ingredients: ["400g molokhia", "4 chicken pieces", "6 cups water", "6 cloves garlic", "1 tbsp coriander", "Ghee"],
    instructions: ["Boil the chicken to make broth", "Add molokhia to the hot broth", "Fry garlic and coriander in ghee", "Add them to the pot"],
    nutrition: ["Calories: 350", "Protein: 32g", "Carbs: 12g", "Fat: 18g"],
    tips: ["Don't cover the pot, so the leaves don't sink"]
  }
];

