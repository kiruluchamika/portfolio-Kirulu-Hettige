import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import GlassCard from '../components/GlassCard';

type Repo = {
  name: string;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
};

type User = {
  public_repos: number;
  followers: number;
  following: number;
};

const iconGroups = [
  { title: 'Languages', icons: 'java,ts,js,py,kotlin' },
  { title: 'Frontend & Mobile', icons: 'react,nextjs,vite,tailwind,figma,androidstudio' },
  { title: 'Backend & APIs', icons: 'nodejs,express,spring,hibernate,prisma' },
  { title: 'Databases', icons: 'mysql,postgres,mongodb' },
  { title: 'DevOps & Tools', icons: 'docker,nginx,git,github,linux,postman' },
];

const textGroups = [
  { title: 'Mobile & State', items: ['React Native', 'Expo', 'Zustand'] },
  { title: 'Architecture & Security', items: ['Microservices', 'MVC', 'OOP', 'JWT', 'RBAC', 'OAuth', 'Zod'] },
  { title: 'Integrations & Data', items: ['Stripe', 'Socket.IO', 'Swagger / OpenAPI', 'REST APIs', 'JPA', 'Mongoose', 'SQL'] },
  { title: 'Testing (exposure)', items: ['Playwright', 'Vitest', 'Supertest'] },
  { title: 'Foundational Knowledge', items: ['Kubernetes', 'CI/CD', 'AWS', 'Azure'] },
];

export default function Skills() {
  const username = 'kiruluchamika';
  const [user, setUser] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error('GitHub API rate limited or unavailable');
        const u: User = await uRes.json();
        const r: Repo[] = await rRes.json();
        if (!cancelled) {
          setUser(u);
          setRepos(r);
        }
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? 'Failed to fetch GitHub data');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const totals = useMemo(() => {
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    const langCounts = new Map<string, number>();
    repos.forEach((r) => {
      const lang = r.language ?? 'Other';
      langCounts.set(lang, (langCounts.get(lang) || 0) + 1);
    });
    const topLanguages = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const nonForkRepos = repos.filter((r) => !r.fork).length;
    return { totalStars, topLanguages, nonForkRepos };
  }, [repos]);

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-gray-50 via-blue-50/30 to-cyan-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 dark:from-white dark:via-blue-200 dark:to-white bg-clip-text text-transparent">
            Skills & Expertise
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical proficiency across various technologies and tools.
          </p>
        </motion.div>

        {/* Skills from skillicons.dev, grouped as on the CV */}
        <div className="space-y-10">
          {iconGroups.map((group, index) => (
            <motion.div key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
                <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-cyan-600 mr-4 rounded-full" />
                {group.title}
              </h2>
              <GlassCard className="relative overflow-hidden rounded-2xl liquid-glass liquid-glass-hover">
                <CardContent className="p-6 flex justify-center">
                  <motion.div
                    className="animate-breathe"
                    animate={{ scale: [1, 1.035, 1] }}
                    transition={{ duration: 6.5 + (index % 3) * 0.5, repeat: Infinity, delay: (index % 3) * 0.5 }}
                  >
                    <img
                      src={`https://skillicons.dev/icons?i=${group.icons}&perline=16`}
                      alt={group.title}
                      className="max-w-full h-auto drop-shadow-[0_6px_28px_rgba(59,130,246,0.25)]"
                    />
                  </motion.div>
                </CardContent>
                <div className="pointer-events-none absolute -inset-px rounded-2xl ring-1 ring-white/10" />
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* CV skills without icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <GlassCard className="liquid-glass liquid-glass-hover">
            <CardHeader>
              <CardTitle className="text-xl">Architecture, Integrations & More</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {textGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">{group.title}</h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </GlassCard>
        </motion.div>

        {/* GitHub-derived quick insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <GlassCard className="liquid-glass liquid-glass-hover">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-3">
                GitHub Overview
                <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-gray-600 dark:text-gray-400">Loading GitHub data…</p>
              ) : error ? (
                <p className="text-red-600 dark:text-red-400">{error}</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                      {user?.public_repos ?? 0}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Public repos</div>
                  </div>
                  <div>
                    <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                      {totals.totalStars}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Total stars</div>
                  </div>
                  <div>
                    <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                      {user?.followers ?? 0}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Followers</div>
                  </div>

                  <div className="sm:col-span-3">
                    <h4 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">Top languages (by repo count)</h4>
                    <div className="flex flex-wrap gap-2">
                      {totals.topLanguages.map(([lang, count]) => (
                        <span key={lang} className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm">
                          {lang}: {count}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-blue-700 dark:to-cyan-700 border-none text-white">
            <CardContent className="p-8 text-center">
              <motion.h3
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: 'spring' }}
                className="text-2xl font-bold mb-4"
              >
                Always Learning, Always Growing
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-blue-50 max-w-2xl mx-auto"
              >
                Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks,
                tools, and best practices to stay at the forefront of software development.
              </motion.p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
