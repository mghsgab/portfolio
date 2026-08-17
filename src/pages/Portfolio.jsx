import { Link } from "react-router-dom";
import projects from "../data/projects";

function Portfolio() {

  const featuredProjects = projects.filter(
    (project) =>
      project.nome === "Magic Nightmare" ||
      project.nome === "Atelizie"
  );

  const otherProjects = projects.filter(
    (project) =>
      project.nome !== "Magic Nightmare" &&
      project.nome !== "Atelizie"
  );

  return (

    <main className="portfolio-page">

      {/* NAVBAR */}

      <header className="navbar">

        <div className="logo">
          Gabi.
        </div>

        <nav>

          <Link to="/">
            Home
          </Link>

          <Link to="/sobre">
            Sobre
          </Link>

          <Link to="/portfolio">
            Portfólio
          </Link>

        </nav>

      </header>


      {/* CABEÇALHO */}

      <section className="portfolio-hero">

        <p className="portfolio-label">
          MEU PORTFÓLIO
        </p>

        <h1>
          Projetos que
          <br />
          desenvolvi.
        </h1>

        <p>
          Uma seleção de projetos acadêmicos e pessoais
          envolvendo tecnologia, desenvolvimento, design
          e criação de produtos digitais.
        </p>

      </section>


      {/* PROJETOS EM DESTAQUE */}

      <section className="portfolio-featured">

        <div className="portfolio-section-heading">

          <div>
            <span className="portfolio-number">
              01
            </span>

            <h2>
              Projetos em destaque
            </h2>
          </div>

          <span className="portfolio-line"></span>

        </div>


        <div className="portfolio-featured-grid">

          {featuredProjects.map((project) => (

            <Link
              key={project.id}
              to={`/portfolio/${project.id}`}
              className="portfolio-card portfolio-card-featured"
            >

              <div className="portfolio-card-image">

                <img
                  src={project.imagem}
                  alt={project.nome}
                />

                <span className="portfolio-card-number">
                  {project.nome === "Magic Nightmare"
                    ? "01"
                    : "02"}
                </span>

              </div>


              <div className="portfolio-card-info">

                <span className="portfolio-card-category">
                  {project.categoria}
                </span>

                <h2>
                  {project.nome}
                </h2>

                <p>
                  {project.resumo}
                </p>

                <div className="portfolio-card-link">
                  Ver projeto
                  <span>↗</span>
                </div>

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* OUTROS PROJETOS */}

      <section className="portfolio-projects">

        <div className="portfolio-section-heading">

          <div>
            <span className="portfolio-number">
              02
            </span>

            <h2>
              Outros projetos
            </h2>
          </div>

          <span className="portfolio-line"></span>

        </div>


        <div className="portfolio-grid">

          {otherProjects.map((project) => (

            <Link
              key={project.id}
              to={`/portfolio/${project.id}`}
              className="portfolio-card"
            >

              <div className="portfolio-card-image">

                <img
                  src={project.imagem}
                  alt={project.nome}
                />

                <span className="portfolio-card-number">
                  →
                </span>

              </div>


              <div className="portfolio-card-info">

                <span className="portfolio-card-category">
                  {project.categoria}
                </span>

                <h2>
                  {project.nome}
                </h2>

                <p>
                  {project.resumo}
                </p>

                <div className="portfolio-card-link">
                  Ver projeto
                  <span>↗</span>
                </div>

              </div>

            </Link>

          ))}

        </div>

      </section>

    </main>

  );
}

export default Portfolio;