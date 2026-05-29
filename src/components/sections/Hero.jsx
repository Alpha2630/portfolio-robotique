import 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="accueil" className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <span className="inline-block px-4 py-2 glass-effect rounded-full text-sm">
            🤖 Étudiant en L2 Transformation Numérique
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6"
        >
          Passionné par la
          <br />
          <span className="gradient-text">Robotique</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-lg text-gray-300 mb-8"
        >
          Je suis étudiant en transformation numérique avec une forte passion pour la robotique.
          Ce portfolio retrace mon parcours d'apprentissage et mes projets personnels.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <a href="#projets" className="btn-primary">
            Découvrir mon parcours
          </a>
          <a href="#contact" className="btn-secondary">
            Me contacter
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;