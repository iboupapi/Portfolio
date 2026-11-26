import { motion } from "framer-motion";

import workflowImg from "../assets/workflow-engine.svg";
import hidayaImg from "../assets/Hidaya.webp";
import ndoumbeImg from "../assets/Ndoumbe.webp";
import cnImg from "../assets/plateformeCN.webp";
import davidromaImg from "../assets/david.webp";
import streamlitImg from "../assets/streamlit.webp";

const projects = [
  {
    id: "01",
    image: workflowImg,
    title: "Workflow Engine",
    type: "Moteur de validation · Ministère de la Fonction publique",
    year: "2026",
    context:
      "Moteur de validation configurable, séparé de l'application métier, pour digitaliser et sécuriser les démarches administratives de l'État — de la conception au déploiement.",
    did: [
      "Backend Java 21 / Spring Boot, API REST documentée (OpenAPI/Swagger), JWT & Spring Security",
      "PostgreSQL 17 : migrations Flyway, JSONB, workflows versionnés immuables, conflits gérés (verrous, 409)",
      "Sécurité : SpEL en liste blanche, YAML durci, limitation de débit ; tests d'intégration JUnit 5",
      "Interface React / TypeScript"
    ],
    tech: ["Java 21", "Spring Boot", "React", "TypeScript", "PostgreSQL", "JWT"],
    github: null
  },
  {
    id: "02",
    image: hidayaImg,
    title: "Hidaya",
    type: "Plateforme audio spirituel",
    year: "2025",
    context:
      "Plateforme d'écoute et de partage d'audios spirituels (enseignements, rappels, musique) : bibliothèque par catégories, albums publics/privés déblocables par code d'accès, panneau d'administration et notifications email.",
    did: [
      "Backend Node.js/Express, PostgreSQL + Prisma, stockage S3 (Cloudflare R2), cache Redis",
      "Frontend React 18 + Vite, Tailwind CSS",
      "Rôles utilisateurs, upload audio, statistiques admin",
      "Notifications par email"
    ],
    tech: ["Node.js", "Express", "React", "PostgreSQL", "Prisma", "Redis"],
    github: "https://github.com/iboupapi/Hidaya",
    flip: true
  },
  {
    id: "03",
    image: ndoumbeImg,
    title: "Ndoumbé",
    type: "Réseau Social · Bien-être & Santé",
    year: "2025",
    context:
      "Application web de bien-être et de santé : un réseau social communautaire où les utilisateurs publient, partagent et interagissent autour de ressources et conseils santé.",
    did: [
      "API REST complète : authentification JWT, profils, publications et interactions",
      "Gestion des utilisateurs et des publications — MySQL",
      "Frontend responsive avec gestion d'état"
    ],
    tech: ["Node.js", "Express", "MySQL", "JWT", "React"],
    github: "https://github.com/iboupapi/ndoumbe"
  },
  {
    id: "04",
    image: cnImg,
    title: "Plateforme CN",
    type: "Outil Collaboratif · UN-CHK",
    year: "2024",
    context:
      "Outil collaboratif pour les étudiants des filières scientifiques de l'Université Numérique Cheikh Hamidou Kane : organisation des groupes de travail et coordination des projets académiques.",
    did: [
      "API REST Node.js & Express, authentification JWT et gestion des groupes — MySQL"
    ],
    tech: ["Node.js", "Express", "MySQL", "JWT"],
    github: null,
    flip: true
  },
  {
    id: "05",
    image: davidromaImg,
    title: "David Roma",
    type: "Site Vitrine · Projet Client",
    year: "2025",
    context:
      "Site vitrine haut de gamme pour un client réel à Dakar : une identité visuelle premium, des animations soignées et une mise en ligne professionnelle.",
    did: [
      "Design responsive d'inspiration luxe",
      "Animations et micro-interactions fluides",
      "Optimisation des performances",
      "Déploiement continu sur Vercel"
    ],
    tech: ["React", "Node.js", "Vercel"],
    live: "https://david-roma.vercel.app/"
  },
  {
    id: "06",
    image: streamlitImg,
    title: "Offres Emploi Sénégal",
    type: "Projet Data Analytics",
    year: "2026",
    context:
      "Cartographier le marché de l'emploi sénégalais : collecte et analyse de 14 848 offres pour identifier les tendances, secteurs et compétences les plus demandés.",
    did: [
      "Web scraping à grande échelle (14 848 offres)",
      "Pipeline de nettoyage et d'analyse avec Pandas",
      "Dashboard interactif Streamlit",
      "Visualisations métier Power BI"
    ],
    tech: ["Python", "Pandas", "Power BI", "Streamlit"],
    live: "https://offresenegal.streamlit.app/",
    flip: true
  }
];

export default function Projects() {
  return (
    <section id="projects">

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <div className="section-label">Projets</div>

        <h2 className="section-title">
          Case studies
        </h2>

        <p className="section-sub">
          Contexte, approche, réalisations — pas juste une liste de technologies.
        </p>
      </motion.div>

      <div className="case-studies">

        {projects.map((project) => (

          <motion.article
            key={project.id}
            className={`case-study ${project.flip ? "flip" : ""}`}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true, margin: "-80px" }}
          >

            {/* MEDIA */}
            <div className="case-media">
              <span className="case-index">{project.id}</span>
              <img
                src={project.image}
                alt={`Capture d'écran — ${project.title}`}
                loading="lazy"
              />
            </div>

            {/* BODY */}
            <div className="case-body">

              <div className="case-meta">
                {project.type} · {project.year}
              </div>

              <h3 className="case-title">{project.title}</h3>

              <p className="case-context">{project.context}</p>

              <div className="case-did">
                <h4>Ce que j'ai fait</h4>
                <ul>
                  {project.did.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="case-tech">
                {project.tech.map((item, i) => (
                  <span key={i} className="tech-badge">{item}</span>
                ))}
              </div>

              <div className="case-links">
                {project.github && (
                  <a
                    className="project-link"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub →
                  </a>
                )}

                {project.live && (
                  <a
                    className="project-live"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="project-live-dot"></span>
                    Voir le projet live
                  </a>
                )}
              </div>

            </div>

          </motion.article>

        ))}

      </div>

    </section>
  );
}
