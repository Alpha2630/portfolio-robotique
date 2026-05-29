import  { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulation d'envoi - dans la réalité, vous connecteriez à un backend
    console.log('Message envoyé:', formData);
    setIsSent(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Me <span className="gradient-text">Contacter</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Vous avez un projet, une question ou simplement envie d'échanger sur la robotique ?
            N'hésitez pas à m'écrire !
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-effect rounded-3xl p-8 md:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">
                Nom complet
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#ff3366] transition-colors"
                placeholder="Jean Dupont"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#ff3366] transition-colors"
                placeholder="jean.dupont@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-300 mb-2 font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#ff3366] transition-colors resize-none"
                placeholder="Votre message ici..."
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-gradient-to-r from-[#ff3366] to-[#ff6b3d] text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
            >
              Envoyer le message
            </motion.button>

            {isSent && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-3 bg-green-500/20 border border-green-500/50 rounded-xl text-center text-green-300"
              >
                ✅ Message envoyé avec succès ! Je vous répondrai rapidement.
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Informations de contact alternatives */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl mb-2">📧</div>
            <h3 className="text-white font-semibold mb-1">Email</h3>
            <a href="mailto:votre.email@example.com" className="text-gray-400 hover:text-[#ff3366] transition">
              votre.email@example.com
            </a>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">📍</div>
            <h3 className="text-white font-semibold mb-1">Localisation</h3>
            <p className="text-gray-400">France</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🔗</div>
            <h3 className="text-white font-semibold mb-1">Réseaux</h3>
            <div className="flex gap-4 justify-center">
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                GitHub
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;