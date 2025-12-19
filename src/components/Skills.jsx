import { motion } from 'framer-motion'
import { cpHighlights, skillCategories, skillLevels, softSkills, skillProficiency } from '../data/content'
import SectionHeader from './SectionHeader'

const categoryColors = {
  'Programming Languages': { border: 'border-amber-500/20', hover: 'hover:border-amber-500/40', badge: 'text-amber-400', glow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]' },
  'Backend Frameworks': { border: 'border-emerald-500/20', hover: 'hover:border-emerald-500/40', badge: 'text-emerald-400', glow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]' },
  'Frontend Frameworks': { border: 'border-cyan-500/20', hover: 'hover:border-cyan-500/40', badge: 'text-cyan-400', glow: 'hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]' },
  'Databases': { border: 'border-purple-500/20', hover: 'hover:border-purple-500/40', badge: 'text-purple-400', glow: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]' },
  'Developer Tools & Platforms': { border: 'border-blue-500/20', hover: 'hover:border-blue-500/40', badge: 'text-blue-400', glow: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]' },
  'Computer Science Core Skills': { border: 'border-rose-500/20', hover: 'hover:border-rose-500/40', badge: 'text-rose-400', glow: 'hover:shadow-[0_0_30px_rgba(244,63,94,0.1)]' },
  'AI & Machine Learning': { border: 'border-pink-500/20', hover: 'hover:border-pink-500/40', badge: 'text-pink-400', glow: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.1)]' },
}

const SkillBar = ({ name, level, color, index }) => (
  <motion.div 
    className="space-y-2"
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.08 }}
    viewport={{ once: true }}
  >
    <div className="flex justify-between text-sm">
      <span className="font-medium text-slate-200">{name}</span>
      <span className="text-slate-400">{level}%</span>
    </div>
    <div className="h-2.5 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50">
      <motion.div 
        className={`h-full bg-gradient-to-r ${color} rounded-full relative`}
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 1, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
      </motion.div>
    </div>
  </motion.div>
)

const Skills = () => {
  return (
    <section id="skills" className="section-container scroll-mt-24 space-y-10">
      <SectionHeader
        eyebrow="Skills"
        title="Technical toolbox"
        description="A balanced mix of backend strength, frontend craft, competitive programming, and the habits that keep teams moving."
        align="center"
      />

      {/* Skill Proficiency Bars */}
      <motion.div 
        className="glass-card p-6 sm:p-8 border-cyan-500/20 hover:border-cyan-500/30 transition-all"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        whileHover={{ 
          boxShadow: '0 25px 50px rgba(34, 211, 238, 0.1)'
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-slate-50">Skill Proficiency</h3>
            <p className="text-sm text-slate-400 mt-1">My expertise levels across key technologies</p>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-cyan-400 font-semibold">Proficiency</span>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2">
          {skillProficiency.map((skill, index) => (
            <SkillBar 
              key={skill.name}
              name={skill.name}
              level={skill.level}
              color={skill.color}
              index={index}
            />
          ))}
        </div>
      </motion.div>

      <motion.div 
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {skillCategories.map((group, index) => {
          const colors = categoryColors[group.title] || { border: 'border-cyan-500/20', hover: 'hover:border-cyan-500/40', badge: 'text-cyan-400', glow: 'hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]' }
          
          return (
            <motion.div
              key={group.title}
              className={`glass-card flex h-full flex-col p-5 sm:p-6 transition duration-300 tilt-card ${colors.border} ${colors.hover} ${colors.glow}`}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-50">{group.title}</h3>
                <motion.span 
                  className={`text-xs uppercase tracking-[0.2em] ${colors.badge}`}
                  whileHover={{ scale: 1.1 }}
                >
                  Core
                </motion.span>
              </div>
              <p className="mt-2 text-sm text-slate-400">{group.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    className={`rounded-full border ${colors.border} bg-slate-900/60 px-3 py-1 text-sm text-slate-200 shadow-sm transition cursor-default hover:bg-slate-800/80`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 + skillIndex * 0.05 + 0.3 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, y: -3 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div 
        className="grid gap-4 md:grid-cols-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {/* Competitive Programming Card */}
        <motion.div 
          className="glass-card flex h-full flex-col p-5 sm:p-6 transition duration-300 tilt-card border-rose-500/20 hover:border-rose-500/40 hover:shadow-[0_0_30px_rgba(244,63,94,0.1)]"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-50">{cpHighlights.title}</h3>
            <span className="text-xs uppercase tracking-[0.2em] text-rose-400 font-semibold">
              CP
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-400">{cpHighlights.description}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {cpHighlights.bullets.map((bullet, index) => (
              <motion.li 
                key={bullet} 
                className="flex gap-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                viewport={{ once: true }}
              >
                <motion.span 
                  className="mt-1 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-rose-300 to-pink-400"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                />
                <span>{bullet}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Soft Skills Card */}
        <motion.div 
          className="glass-card flex h-full flex-col p-5 sm:p-6 transition duration-300 tilt-card border-amber-500/20 hover:border-amber-500/40 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-50">{softSkills.title}</h3>
            <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">Team</span>
          </div>
          <p className="mt-2 text-sm text-slate-400">{softSkills.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {softSkills.items.map((skill, index) => (
              <motion.span
                key={skill}
                className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm text-amber-100 shadow-sm transition cursor-default hover:bg-amber-500/20"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, y: -3 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Skill Levels */}
      <motion.div 
        className="glass-card p-5 sm:p-6 transition duration-300 tilt-card border-purple-500/20 hover:border-purple-500/40"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
        whileHover={{ 
          scale: 1.01,
          boxShadow: '0 25px 50px rgba(168, 85, 247, 0.1)'
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-50">Top Skills</h3>
          <span className="text-xs uppercase tracking-[0.2em] text-purple-400 font-semibold">Snapshot</span>
        </div>
        <p className="mt-2 text-sm text-slate-400">A quick, honest view of my strongest areas right now.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {skillLevels.map((skill, index) => (
            <motion.div 
              key={skill.name} 
              className="rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-3 shadow-sm transition hover:bg-purple-500/15"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -3 }}
            >
              <div className="text-sm font-semibold text-slate-50">{skill.name}</div>
              <motion.div 
                className="text-xs uppercase tracking-[0.2em] text-purple-200"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                viewport={{ once: true }}
              >
                {skill.level}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills
