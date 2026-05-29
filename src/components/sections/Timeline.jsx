import 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Timeline = () => {
  const [ref, inView] = useInView({ triggerOnce: true });

  const steps = [
    {
      year: "2024 - Présent",
      title: "Découverte de la robotique",
      description: "Premiers projets Arduino, apprentissage de la programmation embarquée",
      icon: "🤖"
    },
    {
      year: "2023 - 2024",
      title: "Formation en développement web",
      description: "React, Three.js, création de ce portfolio interactif",
      icon: "💻"
    },
    {
      year: "2022 - 2023",
      title: "L1 Transformation Numérique",
      description: "Découverte des bases du numérique et de la programmation",
      icon: "🎓"
    },
    {
      year: "Projet actuel",
      title: "Robot suiveur de ligne",
      description: "Construction et programmation d'un robot autonome",
      icon: "🚗"
    }
  ];

  return (
    <section id="timeline" className="py-20 px-4 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl font-bold text-center text-white mb-12"
        >
          Mon <span className="gradient-text">parcours</span>
        </motion.h2>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-[#ff3366] to-[#ff6b3d]"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            >
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                <div className="glass-effect rounded-2xl p-6">
                  <div className="text-3xl mb-2">{step.icon}</div>
                  <div className="text-sm text-[#ff3366] font-semibold mb-1">{step.year}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-300 text-sm">{step.description}</p>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#ff3366] rounded-full border-2 border-white"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;