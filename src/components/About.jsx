export default function About() {
  return (
    <>
      <section id="about">

        <div className="section-label">
          À propos
        </div>

        <h2 className="section-title">
          Qui suis-je ?
        </h2>

        <div className="about-grid">

          <div>

            <div className="about-text">

              <p>
                Développeur informatique polyvalent, je participe à
                toutes les étapes du cycle de développement : de
                l'analyse des besoins à la conception, au
                développement et au déploiement d'applications.
                Je combine formation académique, expérience
                professionnelle et projets pratiques pour concevoir
                des solutions fiables, évolutives et adaptées aux
                besoins.
              </p>

              <p>
                Ma stack principale :{" "}
                <strong style={{ color: "var(--accent)" }}>
                  Java / Spring Boot &amp; Node.js / NestJS
                </strong>{" "}
                côté backend,{" "}
                <strong style={{ color: "var(--accent)" }}>
                  React, Angular &amp; TypeScript
                </strong>{" "}
                côté frontend, et{" "}
                <strong style={{ color: "var(--accent2)" }}>
                  Python, Power BI &amp; IA
                </strong>{" "}
                pour la data. Je suis également{" "}
                <strong style={{ color: "var(--accent2)" }}>
                  alternant Data Analyste &amp; IA
                </strong>{" "}
                et curieux par nature — je me forme en continu.
              </p>

              <p>
                Basé à{" "}
                <strong style={{ color: "var(--accent)" }}>
                  Dakar
                </strong>,
                {" "}je travaille sur des applications réelles —
                du moteur de workflow du Ministère de la Fonction
                publique aux plateformes étudiantes de l'UN-CHK —
                avec l'habitude de livrer en équipe et sous
                pression.
              </p>

            </div>

            <div className="about-stats">

              <div className="stat-card">
                <div className="stat-num">6</div>
                <div className="stat-label">
                  Projets livrés
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-num">L3</div>
                <div className="stat-label">
                  Développement Web & Mobile
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-num">3</div>
                <div className="stat-label">
                  Expériences pro
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-num">6</div>
                <div className="stat-label">
                  Certifications
                </div>
              </div>

            </div>

          </div>

          <div className="about-card reveal">

            <div className="about-card-title">
              // Infos rapides
            </div>

            <div className="info-row">
              <span className="info-key">
                Localisation
              </span>

              <span className="info-val">
                Dakar, Sénégal
              </span>
            </div>

            <div className="info-row">
              <span className="info-key">
                Spécialité
              </span>

              <span className="info-val">
                Full-Stack · Java/Spring Boot · React · Data &amp; IA
              </span>
            </div>

            <div className="info-row">
              <span className="info-key">
                Formation
              </span>

              <span className="info-val">
                Licence Dev Web & Mobile — UN-CHK
              </span>
            </div>

            <div className="info-row">
              <span className="info-key">
                GitHub
              </span>

              <span className="info-val">
                <a
                  href="https://github.com/iboupapi"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/iboupapi
                </a>
              </span>
            </div>

            <div className="info-row">
              <span className="info-key">
                LinkedIn
              </span>

              <span className="info-val">
                <a
                  href="https://linkedin.com/in/ibrahima-ndoye"
                  target="_blank"
                  rel="noreferrer"
                >
                  ibrahima-ndoye
                </a>
              </span>
            </div>

            <div className="info-row">
              <span className="info-key">
                Téléphone
              </span>

              <span className="info-val">
                77-290-49-98
              </span>
            </div>

            <div className="info-row">
              <span className="info-key">
                Email
              </span>

              <span className="info-val">
                <a href="mailto:iboupapi95@gmail.com">
                  iboupapi95@gmail.com
                </a>
              </span>
            </div>

            <div className="info-row">
              <span className="info-key">
                Statut
              </span>

              <span
                className="info-val"
                style={{ color: "var(--accent2)" }}
              >
                ● Ouvert aux opportunités
              </span>
            </div>

          </div>

        </div>

      </section>
    </>
  )
}