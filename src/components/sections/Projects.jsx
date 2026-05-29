import  'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ProjectCard from '../ui/ProjectCard';
import { projectsData } from '../../data/projects';

const Projects = ({ onRobotHover }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="projets" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mes Projets <span className="gradient-text">Robotiques</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Découvrez une sélection de mes réalisations les plus innovantes dans le domaine de la robotique
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onHover={onRobotHover}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;