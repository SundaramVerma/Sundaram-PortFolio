import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { projects } from '../data/content'
import SectionHeader from './SectionHeader'

const accentColors = {
  amber: {
    ring: 'ring-amber-500/30',
    bg: 'bg-amber-500/10',
    text: 'text-amber-100',
    border: 'border-amber-500/30',
    glow: 'hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]',
    iconBg: 'bg-gradient-to-br from-amber-500/20 to-orange-500/20',
    featureBg: 'bg-amber-500/20 text-amber-200',
  },
  emerald: {
    ring: 'ring-emerald-500/30',
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-100',
    border: 'border-emerald-500/30',
    glow: 'hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]',
    iconBg: 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20',
    featureBg: 'bg-emerald-500/20 text-emerald-200',
  },
  purple: {
    ring: 'ring-purple-500/30',
    bg: 'bg-purple-500/10',
    text: 'text-purple-100',
    border: 'border-purple-500/30',
    glow: 'hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]',
    iconBg: 'bg-gradient-to-br from-purple-500/20 to-violet-500/20',
    featureBg: 'bg-purple-500/20 text-purple-200',
  },
  blue: {
    ring: 'ring-blue-500/30',
    bg: 'bg-blue-500/10',
    text: 'text-blue-100',
    border: 'border-blue-500/30',
    glow: 'hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]',
    iconBg: 'bg-gradient-to-br from-blue-500/20 to-indigo-500/20',
    featureBg: 'bg-blue-500/20 text-blue-200',
  },
  cyan: {
    ring: 'ring-cyan-500/30',
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-100',
    border: 'border-cyan-500/30',
    glow: 'hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]',
    iconBg: 'bg-gradient-to-br from-cyan-500/20 to-sky-500/20',
    featureBg: 'bg-cyan-500/20 text-cyan-200',
  },
}

const Projects = () => {
  return (
    <section id="projects" className="section-container scroll-mt-24 space-y-8">
      <SectionHeader
        eyebrow="Projects"
        title="Selected Work"
        description="A few projects that highlight how I think about UI polish, backend reliability, and developer experience."
        align="center"
      />

      <motion.div 
        className="grid gap-6 md:grid-cols-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {projects.map((project, index) => {
          const colors = accentColors[project.accentColor] || accentColors.cyan
          
          return (
            <motion.article
              key={project.title}
              className={`glass-card h-full overflow-hidden transition duration-300 tilt-card group relative ${colors.glow}`}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                y: -8,
              }}
            >
              {/* Colorful Gradient Header */}
              <div className={`relative h-44 overflow-hidden`}>
                {/* Main gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
                
                {/* Animated mesh pattern */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.08)_0%,transparent_50%)]" />
                </div>
                
                {/* Grid pattern overlay */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
                </div>
                
                {/* Large floating icon */}
                <motion.div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className={`text-7xl ${colors.iconBg} p-6 rounded-3xl backdrop-blur-sm border ${colors.border} shadow-2xl`}>
                    {project.icon}
                  </div>
                </motion.div>

                {/* Feature badges */}
                <div className="absolute bottom-3 left-3 flex gap-2">
                  {project.features?.map((feature, i) => (
                    <motion.span
                      key={feature}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${colors.featureBg} backdrop-blur-sm`}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.15 + i * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                    >
                      {feature}
                    </motion.span>
                  ))}
                </div>

                {/* Floating particles */}
                <motion.div 
                  className={`absolute top-4 right-4 w-3 h-3 rounded-full bg-gradient-to-r ${project.gradient} opacity-60`}
                  animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div 
                  className={`absolute top-12 right-12 w-2 h-2 rounded-full bg-gradient-to-r ${project.gradient} opacity-40`}
                  animate={{ y: [0, -10, 0], x: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                />
                <motion.div 
                  className={`absolute bottom-12 right-8 w-2.5 h-2.5 rounded-full bg-gradient-to-r ${project.gradient} opacity-50`}
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />

                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <motion.h3 
                      className="text-xl font-semibold text-slate-50 group-hover:text-cyan-100 transition-colors"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.15 + 0.2 }}
                      viewport={{ once: true }}
                    >
                      {project.title}
                    </motion.h3>
                    <motion.p 
                      className="mt-2 text-sm text-slate-400 line-clamp-3"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.15 + 0.3 }}
                      viewport={{ once: true }}
                    >
                      {project.description}
                    </motion.p>
                  </div>
                </div>

                {/* Tech tags with accent color */}
                <motion.div 
                  className="mt-4 flex flex-wrap gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 + 0.4 }}
                  viewport={{ once: true }}
                >
                  {project.tech.slice(0, 6).map((item, techIndex) => (
                    <motion.span
                      key={item}
                      className={`rounded-full ${colors.bg} px-3 py-1 text-xs font-medium ${colors.text} ${colors.ring} ring-1`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.15 + 0.5 + techIndex * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      {item}
                    </motion.span>
                  ))}
                  {project.tech.length > 6 && (
                    <span className="rounded-full bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-400">
                      +{project.tech.length - 6} more
                    </span>
                  )}
                </motion.div>

                {/* Action buttons */}
                <motion.div 
                  className="mt-5 flex items-center gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 + 0.5 }}
                  viewport={{ once: true }}
                >
                  {project.website && (
                    <motion.a
                      href={project.website}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 rounded-xl ${colors.bg} ${colors.border} border px-4 py-2 text-sm font-semibold ${colors.text} transition hover:scale-105`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FiExternalLink />
                      Live Demo
                    </motion.a>
                  )}
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-600"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FiGithub />
                      Code
                    </motion.a>
                  )}
                </motion.div>
              </div>
            </motion.article>
          )
        })}
      </motion.div>
    </section>
  )
}

export default Projects
