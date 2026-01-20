import { useState } from "react";
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { AppDownloadModal } from "@/components/ui/AppDownloadModal";

import foodHero from "@/assets/food-experience.jpg";
import cocktailsImage from "@/assets/cocktails.jpg";
import dessertImage from "@/assets/dessert.jpg";

const menuItems = [
  {
    id: 1,
    name: "Wagyu Signature Burger",
    description: "Premium wagyu beef, aged cheddar, truffle aioli, brioche bun",
    category: "Mains",
    image: foodHero,
  },
  {
    id: 2,
    name: "Seared Salmon",
    description: "Atlantic salmon, miso glaze, edamame purée, crispy shallots",
    category: "Mains",
    image: foodHero,
  },
  {
    id: 3,
    name: "Truffle Fries",
    description: "Hand-cut fries, truffle oil, parmesan, fresh herbs",
    category: "Sides",
    image: foodHero,
  },
  {
    id: 4,
    name: "Midnight Martini",
    description: "Premium vodka, elderflower, fresh lime, activated charcoal",
    category: "Cocktails",
    image: cocktailsImage,
  },
  {
    id: 5,
    name: "Golden Hour",
    description: "Aged whiskey, honey, orange bitters, gold leaf",
    category: "Cocktails",
    image: cocktailsImage,
  },
  {
    id: 6,
    name: "Chocolate Fondant",
    description: "Belgian chocolate, molten center, vanilla bean ice cream",
    category: "Desserts",
    image: dessertImage,
  },
];

const FoodPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Mains", "Sides", "Cocktails", "Desserts"];
  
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

        <div className="relative z-10 container mx-auto px-6 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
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
