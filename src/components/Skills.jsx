import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Globe,
  Server,
  BrainCircuit,
  GitBranch
} from "lucide-react";

export default function Skills() {
  const skillGroups = [
    {
      icon: <Server size={28} />,
      title: "Backend",
      skills: [
        "Java",
        "Spring Boot",
        "Node.js",
        "Express",
        "NestJS",
        "Django",
        "Laravel"
      ]
    },
    {
      icon: <Database size={28} />,
      title: "API & Données",
      skills: [
        "REST API",
        "JWT Auth",
        "MySQL",
        "PostgreSQL",
        "Database Design",
        "Prisma"
      ]
    },
    {
      icon: <Code2 size={28} />,
      title: "Frontend",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Angular",
        "Tailwind CSS"
      ]
    },
    {
      icon: <BrainCircuit size={28} />,
      title: "Data & IA",
      skills: [
        "Python",
        "Analyse de données",
        "Intelligence Artificielle",
        "Power BI",
        "RAG",
        "Web Scraping"
      ]
    },
    {
      icon: <GitBranch size={28} />,
      title: "Outils & Workflow",
      skills: [
        "Git",
        "GitHub",
        "Postman",
        "Docker",
        "Vercel"
      ]
    },
    {
      icon: <Globe size={28} />,
      title: "Soft Skills",
      skills: [
        "Team Work",
        "Communication",
        "Problem Solving",
        "Adaptability",
        "Creativity"
      ]
    }
  ];

  return (
    <section id="skills">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="section-label">Compétences</div>

        <h2 className="section-title">
          Compétences techniques
        </h2>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            key={index}
            className="skill-group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -8
            }}
          >
            <div className="skill-group-icon">
              {group.icon}
            </div>

            <h3 className="skill-group-title">
              {group.title}
            </h3>

            <div className="skill-tags">
              {group.skills.map((skill, i) => (
                <motion.span
                  key={i}
                  className={`skill-tag ${
                    [
                      "Java", "Spring Boot", "Node.js", "Express",
                      "NestJS", "REST API", "JWT Auth", "MySQL",
                      "PostgreSQL", "TypeScript", "React", "Angular",
                      "Python", "Power BI", "RAG", "Web Scraping",
                      "Git", "GitHub", "Postman", "Docker",
                    ].includes(skill)
                      ? "featured"
                      : ""
                  }`}
                  whileHover={{
                    scale: 1.05
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}