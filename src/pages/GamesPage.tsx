import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Gamepad2, Target, Clock, Users, Zap } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { AppDownloadModal } from "@/components/ui/AppDownloadModal";

import gamingImage from "@/assets/gaming-ps5.jpg";
import snookerImage from "@/assets/snooker-table.jpg";

const ps5Games = [
  {
    id: 1,
    title: "EA Sports FC 24",
    genre: "Sports",
    players: "1–4",
  },
  {
    id: 2,
    title: "Call of Duty: Modern Warfare III",
    genre: "FPS",
    players: "1–4",
  },
  {
    id: 3,
    title: "Gran Turismo 7",
    genre: "Racing",
    players: "1–2",
  },
  {
    id: 4,
    title: "Marvel’s Spider-Man 2",
    genre: "Action / Adventure",
    players: "1",
  },
  {
    id: 5,
    title: "God of War Ragnarök",
    genre: "Action / Story",
    players: "1",
  },
  {
    id: 6,
    title: "Mortal Kombat 1",
    genre: "Fighting",
    players: "1–2",
  },
  {
    id: 7,
    title: "FIFA 23",
    genre: "Sports",
    players: "1–4",
  },
  {
    id: 8,
    title: "Tekken 8",
    genre: "Fighting",
    players: "1–2",
  },
  {
    id: 9,
    title: "NBA 2K24",
    genre: "Sports",
    players: "1–4",
  },
  {
    id: 10,
    title: "Hogwarts Legacy",
    genre: "Adventure / RPG",
    players: "1",
  },
  {
    id: 11,
    title: "Need for Speed Unbound",
    genre: "Racing",
    players: "1–2",
  },
  {
    id: 12,
    title: "GTA V (Enhanced)",
    genre: "Action / Open World",
    players: "1–4",
  },
];


const snookerFeatures = [
  { icon: Target, title: "Professional Tables", description: "Full-size tournament-grade tables" },
  { icon: Clock, title: "Hourly Booking", description: "Flexible time slots via app" },
  { icon: Users, title: "Private Sessions", description: "Reserved areas for groups" },
  { icon: Zap, title: "Premium Equipment", description: "High-quality cues & accessories" },
];

const GamesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <PageLayout>
      {/* PS5 Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src={gamingImage}
            alt="PS5 Gaming"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
        </div>

       <div className="relative z-10 container mx-auto px-6 pt-20 flex justify-center">
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="max-w-3xl text-center"
  >
    <div className="flex items-center justify-center gap-3 mb-6">
      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
        <Gamepad2 size={24} className="text-primary" />
      </div>
      <span className="text-sm uppercase tracking-wider text-foreground-muted font-medium">
        Next-Gen Gaming
      </span>
    </div>

    <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
      PlayStation 5{" "}
      <span className="text-gradient-primary">Experience</span>
    </h1>

    <p className="mx-auto text-xl text-foreground-secondary max-w-xl mb-8">
      Immerse yourself in stunning 4K worlds. Premium gaming stations with 
      the latest titles, designed for the ultimate player experience.
    </p>

    <div className="flex justify-center">
      <PremiumButton onClick={() => setIsModalOpen(true)} size="lg">
        Book Gaming Session
      </PremiumButton>
    </div>
  </motion.div>
</div>

      </section>

      {/* Games Horizontal Scroll */}
      <section className="py-24">
        <div className="container mx-auto px-6 pl-12 mb-8">

          <SectionReveal>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Featured Titles
            </h2>
            <p className="text-foreground-secondary">
              Scroll through our latest collection
            </p>
          </SectionReveal>
        </div>

        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 px-6 hide-scrollbar"
        >
          <div className="flex-shrink-0 w-6" />
          {ps5Games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex-shrink-0 w-72 card-premium overflow-hidden group cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              <div className="relative h-40 overflow-hidden bg-gradient-to-b from-surface to-card">
  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
    <Gamepad2 size={42} className="text-primary/60" />
    <span className="text-xs uppercase tracking-widest text-foreground-muted">
      Available
    </span>
  </div>
</div>

              <div className="p-6">
                <h3 className="font-display text-lg font-semibold mb-2">
                  {game.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-foreground-secondary">
                  <span>{game.genre}</span>
                  <span className="w-1 h-1 rounded-full bg-foreground-muted" />
                  <span>{game.players} Players</span>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="flex-shrink-0 w-6" />
        </div>
      </section>

      {/* Snooker Section */}
      <section className="py-24 bg-gradient-to-b from-background via-snooker/5 to-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <SectionReveal>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-snooker/10 border border-snooker/20 flex items-center justify-center">
                  <Target size={24} className="text-snooker" />
                </div>
                <span className="text-sm uppercase tracking-wider text-foreground-muted font-medium">
                  Classic Elegance
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Snooker{" "}
                <span className="text-snooker">Lounge</span>
              </h2>
              <p className="text-xl text-foreground-secondary mb-10 leading-relaxed">
                Step into a world of refined competition. Professional-grade tables, 
                premium cues, and an atmosphere of distinguished leisure.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-6 mb-10">
                {snookerFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-snooker/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon size={18} className="text-snooker" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-foreground-secondary">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <PremiumButton onClick={() => setIsModalOpen(true)}>
                Reserve a Table
              </PremiumButton>
            </SectionReveal>

            {/* Image */}
            <SectionReveal direction="right">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-3xl overflow-hidden"
              >
                <img
                  src={snookerImage}
                  alt="Snooker Lounge"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </motion.div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
     <section className="py-24">
  <div className="container mx-auto px-6">
    <SectionReveal>
      <div className="card-premium p-12 md:p-16 flex flex-col items-center text-center">
        <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
          Ready to Play?
        </h2>

        <p className="text-foreground-secondary mb-8 max-w-md">
          Book your gaming or snooker session through our app. 
          Exclusive time slots and rewards await.
        </p>

        <PremiumButton size="lg" onClick={() => setIsModalOpen(true)}>
          Book via App
        </PremiumButton>
      </div>
    </SectionReveal>
  </div>
</section>


      <AppDownloadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        action="Booking"
      />
    </PageLayout>
  );
};

export default GamesPage;
