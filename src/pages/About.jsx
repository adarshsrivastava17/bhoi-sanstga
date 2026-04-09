import { motion } from 'framer-motion';
import { FaBullseye, FaEye, FaHeart, FaCheckCircle, FaShieldAlt, FaFileAlt, FaBalanceScale, FaBuilding, FaQuoteLeft, FaGraduationCap, FaHeartbeat, FaFemale, FaHandsHelping, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import CTABanner from '../components/CTABanner';

const certIcons = [FaShieldAlt, FaFileAlt, FaBalanceScale, FaBuilding];

const sectorIcons = {
  education: FaGraduationCap,
  health: FaHeartbeat,
  women: FaFemale,
  welfare: FaHandsHelping,
};

const sectorColors = {
  education: { from: 'from-blue-500', to: 'to-indigo-600', bg: 'bg-blue-50', text: 'text-blue-600', shadow: 'shadow-blue-500/20', border: 'border-blue-100', statBg: 'bg-blue-100', statText: 'text-blue-700' },
  health: { from: 'from-emerald-500', to: 'to-teal-600', bg: 'bg-emerald-50', text: 'text-emerald-600', shadow: 'shadow-emerald-500/20', border: 'border-emerald-100', statBg: 'bg-emerald-100', statText: 'text-emerald-700' },
  women: { from: 'from-pink-500', to: 'to-rose-600', bg: 'bg-pink-50', text: 'text-pink-600', shadow: 'shadow-pink-500/20', border: 'border-pink-100', statBg: 'bg-pink-100', statText: 'text-pink-700' },
  welfare: { from: 'from-amber-500', to: 'to-orange-600', bg: 'bg-amber-50', text: 'text-amber-600', shadow: 'shadow-amber-500/20', border: 'border-amber-100', statBg: 'bg-amber-100', statText: 'text-amber-700' },
};

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-64 h-64 bg-accent-400/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-primary-500/15 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom px-4 sm:px-6 lg:px-8">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-primary-100 text-sm font-semibold mb-4"
          >
            {t.about.badge}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            {t.about.title}{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-300 to-accent-400">
              {t.about.titleHighlight}
            </span>
          </motion.h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-primary-700 leading-relaxed mb-6"
            >
              {t.about.intro}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-primary-600 leading-relaxed"
            >
              {t.about.introP2}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-2xl mb-5 shadow-lg shadow-primary-500/25">
                <FaBullseye />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t.about.mission.title}</h3>
              <p className="text-primary-600 leading-relaxed">{t.about.mission.text}</p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 shadow-xl shadow-primary-500/25 text-white"
            >
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center text-white text-2xl mb-5">
                <FaEye />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.about.vision.title}</h3>
              <p className="text-primary-200 leading-relaxed">{t.about.vision.text}</p>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center text-white text-2xl mb-5 shadow-lg shadow-accent-500/25">
                <FaHeart />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t.about.values.title}</h3>
              <ul className="space-y-3">
                {t.about.values.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary-600">
                    <FaCheckCircle className="text-accent-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════ TEAM SECTION ═══════════ */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700" />
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-accent-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-[0.03]">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="team-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#team-grid)" />
            </svg>
          </div>
        </div>

        <div className="relative container-custom">
          <SectionHeading
            tag={t.team.sectionTag}
            title={t.team.title}
            highlight={t.team.titleHighlight}
            subtitle={t.team.subtitle}
            light
          />

          {/* President Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden shadow-2xl">
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-accent-400/20 to-transparent rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-accent-400/10 to-transparent rounded-tr-full" />

              <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 p-8 lg:p-12">
                {/* President Photo */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative flex-shrink-0"
                >
                  <div className="relative w-52 h-52 lg:w-64 lg:h-64">
                    {/* Glow ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent-400 to-accent-600 blur-md opacity-30 animate-pulse" />
                    {/* Border ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent-300 via-accent-400 to-accent-500 p-1">
                      <div className="w-full h-full rounded-full bg-primary-800 p-1">
                        <img
                          src="/images/president.jpeg"
                          alt={t.team.president.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  {/* Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-5 py-2 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full text-white text-sm font-bold shadow-lg shadow-accent-500/30 whitespace-nowrap"
                  >
                    {t.team.president.role}
                  </motion.div>
                </motion.div>

                {/* President Info */}
                <div className="flex-1 text-center lg:text-left">
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl lg:text-4xl font-bold text-white mb-4"
                  >
                    {t.team.president.name}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-primary-200 leading-relaxed mb-6 text-base"
                  >
                    {t.team.president.bio}
                  </motion.p>

                  {/* Quote */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="relative bg-white/5 rounded-2xl p-5 border border-white/10"
                  >
                    <FaQuoteLeft className="text-accent-400/40 text-2xl absolute top-4 left-4" />
                    <p className="text-accent-200 italic pl-8 text-sm leading-relaxed">
                      {t.team.president.quote}
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════ WORKING SECTORS SECTION ═══════════ */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            tag={t.sectors.sectionTag}
            title={t.sectors.title}
            highlight={t.sectors.titleHighlight}
            subtitle={t.sectors.subtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.sectors.items.map((sector, index) => {
              const IconComp = sectorIcons[sector.icon] || FaHandsHelping;
              const colors = sectorColors[sector.icon] || sectorColors.welfare;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -6, transition: { duration: 0.3 } }}
                  className={`relative group bg-white rounded-2xl p-8 border ${colors.border} shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden`}
                >
                  {/* Decorative gradient orb */}
                  <div className={`absolute -top-10 -right-10 w-40 h-40 ${colors.bg} rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />

                  <div className="relative">
                    {/* Icon & Title Row */}
                    <div className="flex items-start gap-5 mb-5">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.from} ${colors.to} flex items-center justify-center text-white text-2xl shadow-lg ${colors.shadow} flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComp />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {sector.title}
                        </h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${colors.statBg} ${colors.statText}`}>
                          {sector.stats}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed">
                      {sector.desc}
                    </p>

                    {/* Bottom accent line */}
                    <div className={`mt-6 h-1 w-16 rounded-full bg-gradient-to-r ${colors.from} ${colors.to} group-hover:w-full transition-all duration-500`} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            tag="✅"
            title={t.about.certTitle}
            subtitle={t.about.certSubtitle}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.about.certs.map((cert, index) => {
              const Icon = certIcons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center text-primary-600 text-xl mb-4 transition-colors">
                    <Icon />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{cert.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{cert.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
