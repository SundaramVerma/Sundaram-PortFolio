import { motion } from 'framer-motion'
import { FiMessageCircle } from 'react-icons/fi'
import { testimonials } from '../data/content'
import SectionHeader from './SectionHeader'

const colorSchemes = {
  cyan: {
    border: 'border-cyan-500/30',
    bg: 'bg-cyan-500/10',
    quote: 'text-cyan-400',
    glow: 'hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]',
    accent: 'from-cyan-400 to-blue-500',
  },
  purple: {
    border: 'border-purple-500/30',
    bg: 'bg-purple-500/10',
    quote: 'text-purple-400',
    glow: 'hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]',
    accent: 'from-purple-400 to-violet-500',
  },
  emerald: {
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-500/10',
    quote: 'text-emerald-400',
    glow: 'hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]',
    accent: 'from-emerald-400 to-teal-500',
  },
  amber: {
    border: 'border-amber-500/30',
    bg: 'bg-amber-500/10',
    quote: 'text-amber-400',
    glow: 'hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]',
    accent: 'from-amber-400 to-orange-500',
  },
}

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-container scroll-mt-24 space-y-8 pb-8">
      <SectionHeader
        eyebrow="Testimonials"
        title="What people say"
        description="Feedback from colleagues and teammates I've had the pleasure of working with."
        align="center"
      />

      <motion.div 
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {testimonials.map((testimonial, index) => {
          const colors = colorSchemes[testimonial.color] || colorSchemes.cyan
          
          return (
            <motion.div
              key={index}
              className={`glass-card p-6 transition duration-300 tilt-card ${colors.border} hover:${colors.border.replace('/30', '/50')} ${colors.glow} relative overflow-hidden`}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                y: -5,
              }}
            >
              {/* Quote icon */}
              <motion.div 
                className={`absolute top-4 right-4 ${colors.quote} opacity-20`}
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.15 + 0.3, type: 'spring' }}
                viewport={{ once: true }}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </motion.div>

              {/* Gradient accent line */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${colors.accent}`} />

              {/* Quote text */}
              <motion.p 
                className="text-slate-300 italic leading-relaxed pr-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 + 0.2 }}
                viewport={{ once: true }}
              >
                "{testimonial.quote}"
              </motion.p>

              {/* Author info */}
              <motion.div 
                className="mt-6 flex items-center gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 + 0.4 }}
                viewport={{ once: true }}
              >
                {/* Avatar placeholder with gradient */}
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${colors.accent} flex items-center justify-center text-white font-bold text-lg`}>
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-slate-100">{testimonial.name}</p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </motion.div>

              {/* Decorative corner gradient */}
              <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full ${colors.bg} blur-2xl opacity-50`} />
            </motion.div>
          )
        })}
      </motion.div>

      {/* Call to action */}
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="text-sm text-slate-400 flex items-center justify-center gap-2">
          <FiMessageCircle className="text-cyan-400" />
          Want to share your experience working with me?{' '}
          <a href="mailto:sundramvarma7236@gmail.com" className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 transition">
            Get in touch
          </a>
        </p>
      </motion.div>
    </section>
  )
}

export default Testimonials

