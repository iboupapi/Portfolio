import { motion } from "framer-motion";

import ndoumbeImg from "../assets/Ndoumbe.webp";
import cnImg from "../assets/plateformeCN.webp";
import hidayaImg from "../assets/Hidaya.webp";
import davidromaImg from "../assets/david.webp";
import streamlitImg from "../assets/streamlit.webp";

const projects = [
  {
    id: "01",
    image: ndoumbeImg,
    title: "Ndoumbé",
    type: "Réseau Social · Bien-être & Santé",
    year: "2025",
    context:
      "Concevoir une plateforme sociale communautaire dédiée au bien-être et à la santé au Sénégal — un espace où les utilisateurs publient, partagent et interagissent autour de ressources et conseils santé.",
    did: [
      "API REST complète : authentification, profils, publications et interactions",
      "Frontend React responsive avec gestion d'état",
      "Modélisation MySQL et requêtes optimisées",
      "Sécurisation des endpoints avec JWT"
    ],
    tech: ["Node.js", "Express", "MySQL", "JWT", "React"],
    github: "https://github.com/iboupapi/ndoumbe"
  },
  {
    id: "02",
    image: cnImg,
    title: "Plateforme CN",
    type: "Outil Collaboratif · UN-CHK",
    year: "2024",
    context:
      "Outiller les étudiants en sciences de l'UN-CHK : une plateforme collaborative pour organiser les groupes de travail, partager des ressources et coordonner les projets académiques.",
    did: [
      "API REST et authentification JWT",
      "Gestion des groupes, des membres et des droits d'accès",
      "Base de données MySQL",
      "Interface web accessible sur mobile"
    ],
    tech: ["Node.js", "Express", "MySQL", "JWT", "React"],
    github: null
  },
  {
    id: "03",
    image: hidayaImg,
    title: "Hidaya",
    type: "Plateforme Podcast Spirituel",
    year: "2024",
    context:
      "Donner vie à une plateforme de podcasts et de contenu spirituel : catalogue consultable, lecture audio fluide et expérience immersive pensée pour le web.",
    did: [
      "Streaming audio directement dans le navigateur",
      "Catalogue de podcasts et gestion de contenu",
      "Authentification et suivi de lecture",
      "Design responsive et soigné"
    ],
    tech: ["Node.js", "React", "MySQL"],
    github: "https://github.com/iboupapi/Hidaya"
  },
  {
    id: "04",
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
    id: "05",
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
