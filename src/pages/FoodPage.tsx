import { useState } from "react";
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { AppDownloadModal } from "@/components/ui/AppDownloadModal";

import foodHero from "@/assets/food-experience.jpg";
import cocktailsImage from "@/assets/cocktails.jpg";
import dessertImage from "@/assets/dessert.jpg";
import breadOmletteImg from "@/assets/menu/bread-omlette/bread-omelete.jpg";
import cheeseOmletteImg from "@/assets/menu/bread-omlette/cheese-omelete.jpg";
import chickenBreadOmletteImg from "@/assets/menu/bread-omlette/chicken-bread-omlette.jpg";
import masalaOmletteImg from "@/assets/menu/bread-omlette/masala-omelette.jpg";
import mushroomOmletteImg from "@/assets/menu/bread-omlette/mushroom-omelette.jpg";
import paneerOmletteImg from "@/assets/menu/bread-omlette/paneer-omelette.jpg";

import chickenBurgerImg from "@/assets/menu/burger/chicken-burger.jpg";
import nuggetsBurgerImg from "@/assets/menu/burger/nuggets-burger.jpg";
import vegBurgerImg from "@/assets/menu/burger/veg-burger.jpg";
import zingerBurgerImg from "@/assets/menu/burger/zinger-burger.jpg";

import classicFriesImg from "@/assets/menu/french-fries/french-fries.jpg";
import masalaFriesImg from "@/assets/menu/french-fries/masala-fries.jpg";
import cheeseFriesImg from "@/assets/menu/french-fries/cheese-french-fries.jpg";
import cheeseMasalaFriesImg from "@/assets/menu/french-fries/cheese-masala-fries.jpg";
import loadedFriesImg from "@/assets/menu/french-fries/loaded-fries.jpg";

import vegMaggiImg from "@/assets/menu/maggi/veg-maggi.jpg";
import eggMaggiImg from "@/assets/menu/maggi/egg-maggi.jpg";
import chickenMaggiImg from "@/assets/menu/maggi/chicken-maggi.jpg";
import mushroomMaggiImg from "@/assets/menu/maggi/mushroom-maggi.jpg";
import paneerMaggiImg from "@/assets/menu/maggi/paneer-maggi.jpg";

import vegMomosImg from "@/assets/menu/momos/veg-momos.jpg";
import paneerMomosImg from "@/assets/menu/momos/paneer-momos.jpg";
import chickenMomosImg from "@/assets/menu/momos/chicken-momos.jpg";

import vegPastaImg from "@/assets/menu/pasta/veg-pasta.jpg";
import eggPastaImg from "@/assets/menu/pasta/egg-pasta.jpg";
import mushroomPastaImg from "@/assets/menu/pasta/mushroom-pasta.jpg";
import paneerPastaImg from "@/assets/menu/pasta/paneer-pasta.jpg";
import chickenPastaImg from "@/assets/menu/pasta/chicken-pasta.jpg";

import vegNuggetsImg from "@/assets/menu/pasta/nuggets/veg-nuggets.jpg";
import chickenNuggetsImg from "@/assets/menu/pasta/nuggets/chicken-nuggets.jpg";
import chickenCheeseNuggetsImg from "@/assets/menu/pasta/nuggets/chicken-cheese-nuggets.jpg";
import cheeseCornNuggetsImg from "@/assets/menu/pasta/nuggets/cheese-corn-nuggets.jpg";
import cheeseBowlNuggetsImg from "@/assets/menu/pasta/nuggets/cheese-bowl-nuggets.jpg";

import chickenPizzaImg from "@/assets/menu/pizza/chicken-pizza.jpg";
import mushroomPizzaImg from "@/assets/menu/pizza/mushroom-pizza.jpg";
import paneerPizzaImg from "@/assets/menu/pizza/paneer-pizza.jpg";

import chickenClubImg from "@/assets/menu/Sandwich/chicken-club.jpg";
import chickenToastImg from "@/assets/menu/Sandwich/chicken-toast.jpg";
import chillyToastImg from "@/assets/menu/Sandwich/chilly-toast.jpg";
import eggSandwichImg from "@/assets/menu/Sandwich/egg-sandwich.jpg";
import masalaToastImg from "@/assets/menu/Sandwich/masala-toast.jpg";
import paneerToastImg from "@/assets/menu/Sandwich/paneer-toast.jpg";

const menuItems = [
  /* ================= MILKSHAKES ================= */
  {
    id: 1,
    name: "Oreo Milkshake",
    description: "Creamy Oreo blended shake",
    category: "Milkshakes",
    image: foodHero,
    price: "₹160",
    bestseller: true,
  },
  {
    id: 2,
    name: "KitKat Milkshake",
    description: "Chocolate KitKat shake",
    category: "Milkshakes",
    image: foodHero,
    price: "₹160",
  },
  {
    id: 3,
    name: "Snickers Shake",
    description: "Rich peanut & chocolate shake",
    category: "Milkshakes",
    image: foodHero,
    price: "₹180",
  },
  {
    id: 4,
    name: "Strawberry Shake",
    description: "Fresh strawberry milkshake",
    category: "Milkshakes",
    image: foodHero,
    price: "₹150",
  },

  /* ================= JUICES ================= */
  {
    id: 10,
    name: "Fresh Lime Juice",
    description: "Classic refreshing sweet lime",
    category: "Juices",
    image: foodHero,
    price: "₹90",
    bestseller: true,
  },
  {
    id: 11,
    name: "Watermelon Juice",
    description: "Freshly extracted watermelon",
    category: "Juices",
    image: foodHero,
    price: "₹80",
  },
  {
    id: 12,
    name: "ABC Juice",
    description: "Apple, Beetroot & Carrot blend",
    category: "Juices",
    image: foodHero,
    price: "₹120",
  },

  /* ================= FALOODA ================= */
  {
    id: 20,
    name: "Classic Falooda",
    description: "Rose syrup, vermicelli, ice cream",
    category: "Falooda",
    image: dessertImage,
    price: "₹180",
    bestseller: true,
  },
  {
    id: 21,
    name: "Mango Falooda",
    description: "Seasonal mango falooda",
    category: "Falooda",
    image: dessertImage,
    price: "₹200",
  },

  /* ================= MOJITO & COCKTAILS ================= */
  {
    id: 30,
    name: "Mint Mojito",
    description: "Mint, lime & soda refreshment",
    category: "Mojito & Cocktails",
    image: cocktailsImage,
    price: "₹140",
    bestseller: true,
  },
  {
    id: 31,
    name: "Blue Lagoon",
    description: "Blue curacao with citrus notes",
    category: "Mojito & Cocktails",
    image: cocktailsImage,
    price: "₹160",
  },

  /* ================= BREAD OMELETTE ================= */
{
  id: 101,
  name: "Bread Omelette",
  description: "Classic egg omelette with toasted bread",
  category: "Bread Omelette",
  image: breadOmletteImg,
  price: "₹90",
  bestseller: true,
},
{
  id: 102,
  name: "Cheese Omelette",
  description: "Cheesy omelette served with bread",
  category: "Bread Omelette",
  image: cheeseOmletteImg,
  price: "₹110",
},
{
  id: 103,
  name: "Chicken Bread Omelette",
  description: "Spicy chicken omelette with bread",
  category: "Bread Omelette",
  image: chickenBreadOmletteImg,
  price: "₹130",
},
{
  id: 104,
  name: "Masala Omelette",
  description: "Indian-style masala omelette",
  category: "Bread Omelette",
  image: masalaOmletteImg,
  price: "₹100",
},
{
  id: 105,
  name: "Mushroom Omelette",
  description: "Mushroom & herb omelette",
  category: "Bread Omelette",
  image: mushroomOmletteImg,
  price: "₹120",
},
{
  id: 106,
  name: "Paneer Omelette",
  description: "Paneer-stuffed omelette",
  category: "Bread Omelette",
  image: paneerOmletteImg,
  price: "₹130",
},
/* ================= PIZZA ================= */
{
  id: 700,
  name: "Chicken Pizza",
  description: "Loaded chicken toppings with melted cheese",
  category: "Pizza",
  image: chickenPizzaImg,
  price: "₹299",
  bestseller: true,
},
{
  id: 701,
  name: "Mushroom Pizza",
  description: "Fresh mushrooms with mozzarella cheese",
  category: "Pizza",
  image: mushroomPizzaImg,
  price: "₹269",
},
{
  id: 702,
  name: "Paneer Pizza",
  description: "Spicy paneer chunks with rich cheese",
  category: "Pizza",
  image: paneerPizzaImg,
  price: "₹279",
},

/* ================= SANDWICH ================= */
{
  id: 800,
  name: "Chicken Club Sandwich",
  description: "Triple layered sandwich with grilled chicken",
  category: "Sandwich",
  image: chickenClubImg,
  price: "₹199",
  bestseller: true,
},
{
  id: 801,
  name: "Chicken Toast Sandwich",
  description: "Grilled chicken toast with spicy mayo",
  category: "Sandwich",
  image: chickenToastImg,
  price: "₹179",
},
{
  id: 802,
  name: "Chilly Toast Sandwich",
  description: "Spicy chilly toast with veggies",
  category: "Sandwich",
  image: chillyToastImg,
  price: "₹149",
},
{
  id: 803,
  name: "Egg Sandwich",
  description: "Fluffy egg omelette sandwich",
  category: "Sandwich",
  image: eggSandwichImg,
  price: "₹159",
},
{
  id: 804,
  name: "Masala Toast",
  description: "Classic masala toast with butter",
  category: "Sandwich",
  image: masalaToastImg,
  price: "₹139",
},
{
  id: 805,
  name: "Paneer Toast Sandwich",
  description: "Spiced paneer filling with toasted bread",
  category: "Sandwich",
  image: paneerToastImg,
  price: "₹169",
},

/* ================= NUGGETS ================= */
{
  id: 600,
  name: "Veg Nuggets",
  description: "Crispy veg nuggets served with dip",
  category: "Nuggets",
  image: vegNuggetsImg,
  price: "₹140",
},
{
  id: 601,
  name: "Chicken Nuggets",
  description: "Golden fried chicken nuggets",
  category: "Nuggets",
  image: chickenNuggetsImg,
  price: "₹180",
  bestseller: true,
},
{
  id: 602,
  name: "Chicken Cheese Nuggets",
  description: "Chicken nuggets stuffed with cheese",
  category: "Nuggets",
  image: chickenCheeseNuggetsImg,
  price: "₹200",
},
{
  id: 603,
  name: "Cheese Corn Nuggets",
  description: "Cheesy corn-filled crunchy nuggets",
  category: "Nuggets",
  image: cheeseCornNuggetsImg,
  price: "₹170",
},
{
  id: 604,
  name: "Cheese Bowl Nuggets",
  description: "Cheese-loaded nuggets platter",
  category: "Nuggets",
  image: cheeseBowlNuggetsImg,
  price: "₹190",
  bestseller: true,
},

/* ================= PASTA ================= */
{
  id: 500,
  name: "Veg Pasta",
  description: "Creamy veg pasta tossed with herbs and veggies",
  category: "Pasta",
  image: vegPastaImg,
  price: "₹160",
  bestseller: true,
},
{
  id: 501,
  name: "Egg Pasta",
  description: "Classic pasta with scrambled egg and spices",
  category: "Pasta",
  image: eggPastaImg,
  price: "₹180",
},
{
  id: 502,
  name: "Mushroom Pasta",
  description: "Rich mushroom pasta in creamy sauce",
  category: "Pasta",
  image: mushroomPastaImg,
  price: "₹190",
},
{
  id: 503,
  name: "Paneer Pasta",
  description: "Soft paneer cubes tossed in creamy pasta",
  category: "Pasta",
  image: paneerPastaImg,
  price: "₹200",
},
{
  id: 504,
  name: "Chicken Pasta",
  description: "Juicy chicken pasta with Italian seasoning",
  category: "Pasta",
  image: chickenPastaImg,
  price: "₹220",
  bestseller: true,
},

/* ================= MOMOS ================= */
{
  id: 400,
  name: "Veg Momos",
  description: "Steamed veg momos served with spicy chutney",
  category: "Momos",
  image: vegMomosImg,
  price: "₹120",
  bestseller: true,
},
{
  id: 401,
  name: "Paneer Momos",
  description: "Soft paneer-filled momos with seasoning",
  category: "Momos",
  image: paneerMomosImg,
  price: "₹140",
},
{
  id: 402,
  name: "Chicken Momos",
  description: "Juicy chicken momos with hot red sauce",
  category: "Momos",
  image: chickenMomosImg,
  price: "₹160",
  bestseller: true,
},

/* ================= FRENCH FRIES ================= */
{
  id: 200,
  name: "Classic French Fries",
  description: "Golden crispy potato fries",
  category: "French Fries",
  image: classicFriesImg,
  price: "₹120",
  bestseller: true,
},
{
  id: 201,
  name: "Masala Fries",
  description: "Spicy Indian masala tossed fries",
  category: "French Fries",
  image: masalaFriesImg,
  price: "₹140",
},
{
  id: 202,
  name: "Cheese Fries",
  description: "Fries loaded with creamy cheese sauce",
  category: "French Fries",
  image: cheeseFriesImg,
  price: "₹160",
},
{
  id: 203,
  name: "Cheese Masala Fries",
  description: "Cheese fries with desi masala twist",
  category: "French Fries",
  image: cheeseMasalaFriesImg,
  price: "₹170",
},
{
  id: 204,
  name: "Loaded Fries",
  description: "Fully loaded fries with sauces & toppings",
  category: "French Fries",
  image: loadedFriesImg,
  price: "₹190",
},

/* ================= MAGGI ================= */
{
  id: 300,
  name: "Veg Maggi",
  description: "Classic veg Maggi with mild spices",
  category: "Maggi",
  image: vegMaggiImg,
  price: "₹90",
  bestseller: true,
},
{
  id: 301,
  name: "Egg Maggi",
  description: "Maggi tossed with scrambled eggs",
  category: "Maggi",
  image: eggMaggiImg,
  price: "₹110",
},
{
  id: 302,
  name: "Chicken Maggi",
  description: "Spicy chicken-loaded Maggi",
  category: "Maggi",
  image: chickenMaggiImg,
  price: "₹130",
  bestseller: true,
},
{
  id: 303,
  name: "Mushroom Maggi",
  description: "Maggi cooked with sautéed mushrooms",
  category: "Maggi",
  image: mushroomMaggiImg,
  price: "₹120",
},
{
  id: 304,
  name: "Paneer Maggi",
  description: "Soft paneer cubes mixed with masala Maggi",
  category: "Maggi",
  image: paneerMaggiImg,
  price: "₹130",
},

  /* ================= BURGER ================= */
  {
    id: 40,
    name: "Chicken Burger",
    description: "Juicy chicken patty with sauces",
    category: "Burger",
    image: chickenBurgerImg,
    price: "₹180",
    bestseller: true,
  },
  {
    id: 41,
    name: "Nuggets Burger",
    description: "Crispy veg patty with cheese",
    category: "Burger",
    image: nuggetsBurgerImg,
    price: "₹150",
  },

  
  {
    id: 50,
    name: "Veg Burger",
    description: "Steamed momos with spicy chutney",
    category: "Burger",
    image: vegBurgerImg,
    price: "₹160",
    bestseller: true,
  },
  {
    id: 51,
    name: "Zinger Burger",
    description: "Crispy fried veg momos",
    category: "Burger",
    image: zingerBurgerImg,
    price: "₹150",
  },

  /* ================= COMBOS ================= */
  {
    id: 60,
    name: "Burger + Fries + Drink",
    description: "Perfect meal combo",
    category: "Combos",
    image: foodHero,
    price: "₹299",
    bestseller: true,
  },
  {
    id: 61,
    name: "Momos + Mojito Combo",
    description: "Snack & refresh combo",
    category: "Combos",
    image: foodHero,
    price: "₹249",
  },
];

const FoodPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
  "All",
  "Milkshakes",
  "Juices",
  "Falooda",
  "Mojito & Cocktails",
  "Bread Omelette",
  "Sandwich",
  "French Fries",
  "Nuggets",
  "Maggi",
  "Burger",
  "Momos",
  "Pasta",
  "Pizza",
  "Combos",
  "Beverages",
];

  
  const filteredItems = selectedCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src={foodHero}
            alt="Food & Beverages"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        </div>

        <div className="relative z-10 container mx-auto px-6 pt-20 flex justify-center">
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="max-w-3xl text-center"
  >

            <span className="inline-block px-4 py-2 rounded-full bg-accent-gold/10 border border-accent-gold/20 text-accent-gold text-sm font-medium mb-6">
              Culinary Excellence
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              Food &{" "}
              <span className="text-gradient-gold">Beverages</span>
            </h1>
            <p className="text-xl text-foreground-secondary max-w-xl">
              Every dish tells a story. Every cocktail, a masterpiece. 
              Experience cuisine crafted for those who demand excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          {/* Category Filter */}
          <SectionReveal>
            <div className="flex flex-wrap gap-3 mb-16 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface text-foreground-secondary hover:bg-surface-hover"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <SectionReveal key={item.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="card-premium overflow-hidden group"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-sm text-xs font-medium text-foreground-secondary">
                      {item.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold mb-2">
                      {item.name}
                    </h3>
                    <p className="text-foreground-secondary text-sm mb-6 leading-relaxed">
                      {item.description}
                    </p>
                    <p className="text-sm text-primary font-semibold mb-4">
  {item.price}
</p>

                    <PremiumButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setIsModalOpen(true)}
                      className="w-full"
                    >
                      Order via App
                    </PremiumButton>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 border-t border-border-subtle">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                Crafted with Passion
              </h2>
              <p className="text-foreground-secondary text-lg leading-relaxed">
                Our kitchen combines traditional techniques with modern innovation.
                Every ingredient sourced for quality, every plate designed for perfection.
                This is dining elevated to an art form.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <AppDownloadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        action="Ordering"
      />
    </PageLayout>
  );
};

export default FoodPage;
