import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { GitHubCalendar } from "react-github-calendar";
import { FiStar, FiBook, FiCode } from "react-icons/fi";

import AnimatedLightningBackground from "../ui/AnimatedLightningBackground";
import { SectionHeading, ScrollRule, VelocitySkew, EASE_EXPO, VIEWPORT_ONCE } from "../ui/ScrollPrimitives";

const GITHUB_USERNAME = "abdullahprogramme";

export default function GithubSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [stats, setStats] = useState({
    repos: 0,
    stars: 0,
    topLanguage: "N/A"
  });
  const [calendarReady, setCalendarReady] = useState(false);

  useEffect(() => {
    setCalendarReady(true);

    const fetchStats = async () => {
      try {
        const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
        const userData = await userRes.json();
        
        const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`);
        const reposData = await reposRes.json();
        
        let stars = 0;
        const languages: Record<string, number> = {};
        
        if (Array.isArray(reposData)) {
          reposData.forEach((repo: any) => {
            stars += repo.stargazers_count;
            if (repo.language) {
              languages[repo.language] = (languages[repo.language] || 0) + 1;
            }
          });
        }
        
        const topLanguage = Object.keys(languages).sort((a, b) => languages[b] - languages[a])[0] || 'N/A';
        
        setStats({
          repos: userData.public_repos || 0,
          stars,
          topLanguage
        });
      } catch (err) {
        console.error("Error fetching GitHub stats", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <section
      id="github"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <AnimatedLightningBackground />
      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading number="10" label="GITHUB" title="MY CONTRIBUTIONS" marginBottom="64px" />

        <VelocitySkew intensity={0.03} maxSkew={1.0}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Box - Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 34, clipPath: "inset(0% 0% 14% 0%)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.8, ease: EASE_EXPO }}
            className="lg:col-span-2 flex flex-col items-center justify-center overflow-x-auto"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "2px solid var(--border-strong)",
              boxShadow: "6px 6px 0px var(--border-strong)",
              padding: "32px",
            }}
          >
            <div style={{ width: "100%", overflowX: "auto" }}>
              <div style={{ minWidth: "750px", minHeight: "180px", display: "flex", alignItems: "center" }}>
                {calendarReady ? (
                  <GitHubCalendar 
                    username={GITHUB_USERNAME} 
                    colorScheme="dark"
                    theme={{
                      dark: ['var(--bg-elevated)', 'var(--border-strong)', '#666600', '#AACC00', 'var(--accent)']
                    }}
                    fontSize={12}
                    blockSize={12}
                    blockMargin={4}
                    style={{ fontFamily: "'JetBrains Mono', monospace", color: "var(--text-secondary)" }}
                  />
                ) : (
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-muted)" }}>LOADING CONTRIBUTIONS...</span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Box - Stats */}
          <motion.div
            initial={{ opacity: 0, y: 34, clipPath: "inset(0% 0% 14% 0%)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.8, delay: 0.14, ease: EASE_EXPO }}
            className="col-span-1 flex flex-col justify-center"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "2px solid var(--border-strong)",
              boxShadow: "6px 6px 0px var(--border-strong)",
              padding: "32px",
              gap: "32px"
            }}
          >
            {/* Stat Row: Stars */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FiStar size={16} color="var(--text-muted)" />
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--text-secondary)" }}>Total Stars</span>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", color: "var(--text-primary)" }}>{stats.stars}</span>
            </div>

            {/* Stat Row: Repos */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FiBook size={16} color="var(--text-muted)" />
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--text-secondary)" }}>Public Repos</span>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", color: "var(--text-primary)" }}>{stats.repos}</span>
            </div>

            {/* Stat Row: Top Language */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FiCode size={16} color="var(--text-muted)" />
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--text-secondary)" }}>Top Language</span>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", color: "var(--text-primary)" }}>{stats.topLanguage}</span>
            </div>
          </motion.div>
        </div>
        </VelocitySkew>
      </div>
    </section>
  );
}
