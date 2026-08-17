import { Link, useParams } from "react-router-dom";
import projects from "../data/projects";

function Projeto() {

  const { id } = useParams();

  const project = projects.find(
    (item) => item.id === id
  );


  if (!project) {

    return (

      <main className="project-page">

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


        <section className="project-not-found">

          <h1>
            Projeto não encontrado.
          </h1>

          <Link to="/portfolio">
            ← Voltar para o portfólio
          </Link>

        </section>

      </main>

    );

  }


  return (

    <main className="project-page">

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


      <div className="project-content">

        {/* VOLTAR */}

        <Link
          to="/portfolio"
          className="back-link"
        >
          ← Voltar para o portfólio
        </Link>


        {/* CABEÇALHO */}

        <section className="project-header">

          <p className="project-category">
            {project.categoria}
          </p>

          <h1>
            {project.nome}
          </h1>

          <p className="project-discipline">
            {project.disciplina}
          </p>

        </section>


        {/* IMAGEM PRINCIPAL */}

        <div className="project-main-image">

          <img
            src={project.imagem}
            alt={project.nome}
          />

        </div>


        {/* 01 — RESUMO */}

        <section className="project-section">

          <div className="project-section-title">

            <span>
              01
            </span>

            <h2>
              Sobre o projeto
            </h2>

          </div>

          <p>
            {project.resumo}
          </p>

        </section>


        {/* 02 — OBJETIVO */}

        <section className="project-section">

          <div className="project-section-title">

            <span>
              02
            </span>

            <h2>
              Objetivo
            </h2>

          </div>

          <p>
            {project.objetivo}
          </p>

        </section>


        {/* 03 — DESENVOLVIMENTO */}

        <section className="project-section">

          <div className="project-section-title">

            <span>
              03
            </span>

            <h2>
              O que eu desenvolvi
            </h2>

          </div>

          <p>
            {project.desenvolvimento}
          </p>

        </section>


        {/* 04 — TECNOLOGIAS */}

        <section className="project-section">

          <div className="project-section-title">

            <span>
              04
            </span>

            <h2>
              Tecnologias e ferramentas
            </h2>

          </div>


          <div className="technologies">

            {project.tecnologias.map(
              (technology) => (

                <span
                  key={technology}
                  className="technology-tag"
                >
                  {technology}
                </span>

              )
            )}

          </div>

        </section>


        {/* 05 — PROTÓTIPO */}

        <section className="project-section">

          <div className="project-section-title">

            <span>
              05
            </span>

            <h2>
              Projeto e protótipo
            </h2>

          </div>


          <div className="project-links">

            {project.prototipo && (

              <a
                href={project.prototipo}
                target="_blank"
                rel="noreferrer"
                className="project-action"
              >
                <span>
                  Ver protótipo
                </span>

                <span>
                  ↗
                </span>
              </a>

            )}


            {project.github && (

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-action"
              >
                <span>
                  Ver GitHub
                </span>

                <span>
                  ↗
                </span>
              </a>

            )}


            {!project.prototipo &&
              !project.github && (

                <p className="project-empty">
                  Links do projeto serão adicionados em breve.
                </p>

              )}

          </div>

        </section>


        {/* 06 — EQUIPE */}

        <section className="project-section">

          <div className="project-section-title">

            <span>
              06
            </span>

            <h2>
              Equipe
            </h2>

          </div>


          <div className="team">

            {project.equipe.map(
              (member, index) => (

                <div
                  className="team-member"
                  key={index}
                >

                  <span>
                    {member.nome}
                  </span>

                </div>

              )
            )}

          </div>

        </section>


        {/* 07 — APRENDIZADOS */}

        <section className="project-section">

          <div className="project-section-title">

            <span>
              07
            </span>

            <h2>
              Aprendizados
            </h2>

          </div>

          <p>
            {project.aprendizados}
          </p>

        </section>


        {/* VOLTAR */}

        <div className="project-bottom-link">

          <Link to="/portfolio">
            ← Ver todos os projetos
          </Link>

        </div>

      </div>

    </main>

  );
}

export default Projeto;