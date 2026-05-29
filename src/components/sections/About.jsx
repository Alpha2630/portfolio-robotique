import 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true });

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="glass-effect rounded-3xl p-8 md:p-12"
        >
          <h2 className="text-4xl font-bold text-white mb-8 text-center">
            À propos de <span className="gradient-text">moi</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">👨‍🎓 Mon parcours</h3>
              <p className="text-gray-300 leading-relaxed">
                Actuellement en L2 Transformation Numérique, je développe des compétences en 
                développement web et en technologies émergentes. La robotique est devenue 
                ma véritable passion, et je consacre mon temps libre à apprendre et expérimenter.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">🎯 Mes objectifs</h3>
              <p className="text-gray-300 leading-relaxed">
                À court terme, je souhaite maîtriser les bases de la programmation embarquée 
                et de l'électronique. À long terme, j'aspire à travailler dans le domaine 
                de la robotique autonome et de l'IA.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <h3 className="text-xl font-semibold text-white mb-4">📚 Ce que j'apprends actuellement</h3>
            <div className="flex flex-wrap gap-3">
              {["Arduino", "Python pour robotique", "Three.js", "React", "Capteurs", "IoT"].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-white/10 rounded-full text-gray-300 text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;