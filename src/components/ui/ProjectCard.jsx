import 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const ProjectCard = ({ project, index, onHover }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      onHoverStart={() => onHover(project.color)}
      className="group relative glass-effect rounded-2xl overflow-hidden cursor-pointer"
    >
      <div className="relative p-6">
        {/* Icon */}
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#ff3366]/20 to-[#ff6b3d]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <span className="text-3xl">{project.icon}</span>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        
        {/* Description */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, i) => (
            <span key={i} className="px-2 py-1 bg-white/10 rounded-full text-xs text-gray-300">
              {tag}
            </span>
          ))}
        </div>
        
        {/* Links */}
        <div className="flex gap-3">
          <motion.a
            whileHover={{ scale: 1.1 }}
            href={project.github}
            target="_blank"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FiGithub size={20} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1 }}
            href={project.demo}
            target="_blank"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FiExternalLink size={20} />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;