import { motion } from 'framer-motion';
import { Award, CheckCircle2, Download } from 'lucide-react';
import { Button } from '../components/ui/button';
import { CardContent } from '../components/ui/card';
import GlassCard from '../components/GlassCard';
import logoSliit from '../assets/sliit.png';
import logoServatius from '../assets/servatius.png';
import logoCeylonX from '../assets/ceylonX.png';

type TimelineItem = {
  year: string;
  title: string;
  organization: string;
  description: string;
  highlights?: string[];
  logo: string;
};

const timeline: TimelineItem[] = [
  {
    year: 'June 2026 – December 2026',
    title: 'Intern Software Engineer',
    organization: 'CeylonX Corporation',
    description: 'Six‑month internship building and maintaining enterprise and web applications: Sparkle ERP, the CeylonX website, Launchpad and Abans EV.',
    highlights: [
      'Developed and maintained REST APIs for frontend–backend integration',
      'Investigated and resolved defects across frontend and backend components',
      'Implemented UI fixes and refinements in React and Next.js',
      'Reviewed and optimized MySQL queries to improve data retrieval performance',
    ],
    logo: logoCeylonX,
  },
  {
    year: 'Nov 2023 – Present',
    title: 'BSc (Hons) in IT, Specializing in Software Engineering',
    organization: 'Sri Lanka Institute of Information Technology (SLIIT)',
    description: "CGPA: 3.50 / 4.00 · Dean's List Award. Undergraduate studies focused on software architecture, algorithms, and full‑stack development.",
    logo: logoSliit,
  },
  {
    year: 'Pre‑University',
    title: 'Secondary Education',
    organization: 'St. Servatius College',
    description: 'Completed secondary education with an emphasis on mathematics and computing fundamentals.',
    logo: logoServatius,
  },
];

const certifications = [
  { name: 'Introduction to Amazon Q Developer', issuer: 'AWS' },
  { name: 'Python for Beginners', issuer: 'University of Moratuwa' },
  { name: 'AI/ML Engineer', issuer: 'SLIIT' },
];

const metrics = [
  { label: 'Projects Completed', value: '25+', color: 'from-blue-600 to-cyan-600' },
  { label: 'Technologies Mastered', value: '15+', color: 'from-cyan-600 to-teal-600' },
  { label: 'GitHub Contributions', value: '500+', color: 'from-teal-600 to-green-600' },
  { label: 'Happy Clients', value: '10+', color: 'from-green-600 to-emerald-600' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-gray-50 via-blue-50/30 to-cyan-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 dark:from-white dark:via-blue-200 dark:to-white bg-clip-text text-transparent">
            About Me
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Passionate software engineer dedicated to building elegant solutions that make a difference.
          </p>
          <div className="mt-6">
            <a href="/resume.pdf" download="Kirulu Hettige CV.pdf">
              <Button
                variant="outline"
                className="border-2 border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </Button>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <GlassCard>
            <CardContent className="p-8">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  I'm <strong>Kirulu Chamika</strong>, a <strong>Software Engineering undergraduate @ SLIIT</strong> (CGPA 3.50/4.00, Dean's List)
                  with six months of industry experience as an Intern Software Engineer at <strong>CeylonX</strong>. I enjoy full‑stack development,
                  clean and scalable APIs, and thoughtful user experiences, and I'm currently looking for an <strong>Associate Software Engineer</strong> role.
                </p>
                <ul className="grid sm:grid-cols-2 gap-2 mt-6 list-none p-0">
                  {[
                    'Full‑stack development with React, Next.js, Node.js and Spring Boot',
                    'REST API implementation, debugging and MySQL query optimization',
                    'Mobile development with React Native, Expo and Kotlin',
                    'Microservices, Docker, Docker Compose and Nginx',
                    'Languages: Java, TypeScript, JavaScript, Python, SQL, Kotlin',
                    'Testing exposure with Playwright, Vitest and Supertest'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Achievement Metrics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <GlassCard className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                      className={`text-4xl font-bold mb-2 bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}
                    >
                      {metric.value}
                    </motion.div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {metric.label}
                    </div>
                  </CardContent>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Education & Experience
          </h2>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-cyan-600 to-teal-600 dark:from-blue-400 dark:via-cyan-400 dark:to-teal-400" />

            <div className="space-y-8">
              {timeline.map((item, index) => {
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="relative pl-20"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="absolute left-5 top-6 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg ring-1 ring-blue-400/30 overflow-hidden"
                    >
                      <img
                        src={item.logo}
                        alt={`${item.organization} logo`}
                        className="w-full h-full object-contain p-0.5"
                      />
                    </motion.div>

                    <GlassCard className="hover:shadow-xl transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {item.title}
                          </h3>
                          <span className="text-sm font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white whitespace-nowrap">
                            {item.year}
                          </span>
                        </div>
                        <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                          {item.organization}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">
                          {item.description}
                        </p>
                        {item.highlights && (
                          <ul className="mt-3 space-y-1.5 list-disc pl-5 text-sm text-gray-600 dark:text-gray-400 marker:text-blue-500">
                            {item.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </CardContent>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <GlassCard key={cert.name} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex items-start gap-4">
                  <Award className="w-8 h-8 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{cert.name}</h3>
                    <p className="text-sm text-blue-600 dark:text-blue-400">{cert.issuer}</p>
                  </div>
                </CardContent>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
