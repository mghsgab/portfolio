import gabi from "../assets/gabi.png";
import { Link } from "react-router-dom";
import projects from "../data/projects";

function Home() {
  return (
    <main className="home">

      <header className="navbar">
  <div className="logo">
    Gabi.
  </div>

  <nav>
    <Link to="/">Home</Link>
    <Link to="/sobre">Sobre</Link>
    <Link to="/portfolio">Portfólio</Link>
  </nav>
</header>


      {/* APRESENTAÇÃO */}

      <section className="hero">

        <div className="hero-text">

          <p className="greeting">
            Olá, eu sou
          </p>

          <h1>
  Maria Gabriela
</h1>

<h2>
  Estudante de Sistemas de Informação
  <br />
  na UFPE.
</h2>

<p className="description">
  Sou estudante de Sistemas de Informação no Centro de
  Informática da UFPE, com interesse em tecnologia,
  design e desenvolvimento de produtos digitais.
  Também tenho experiência com desenvolvimento de jogos,
  UX/UI Design e criação de soluções digitais.
</p>

          <div className="hero-buttons">

     <Link
  to="/portfolio"
  className="button primary"
>
  Ver meus projetos
</Link>

         <Link
  to="/sobre"
  className="button secondary"
>
  Sobre mim
</Link>

          </div>

        </div>


        <div className="hero-image">

          <img
            src={gabi}
            alt="Foto de Gabi"
          />

        </div>

      </section>


      {/* PROJETOS EM DESTAQUE */}

{/* PROJETOS EM DESTAQUE */}

  <div className="section-title">

    <p>
      MEUS PROJETOS
    </p>

    <h2>
      Alguns trabalhos que desenvolvi
    </h2>

  </div>


  <div className="projects-grid">

    {projects.slice(0, 3).map((project) => (

      <Link
        key={project.id}
        to={`/portfolio/${project.id}`}
        className="project-card"
      >

        <div className="project-image">

          <img
            src={project.imagem}
            alt={project.nome}
          />

        </div>


        <div className="project-info">

          <span>
            {project.categoria}
          </span>

          <h3>
            {project.nome}
          </h3>

          <p>
            {project.resumo}
          </p>

        </div>

      </Link>

    ))}

  </div>


  <Link
    to="/portfolio"
    className="projects-link"
  >
    Ver todos os projetos →
  </Link>


  <div className="section-title">

    <p>
      CONTATO
    </p>

    <h2>
      Vamos conversar?
    </h2>

  </div>

  <p className="contact-description">
    Estou aberta a oportunidades, projetos e conexões
    relacionadas à tecnologia, design e desenvolvimento
    de produtos digitais.

    <p>
      
    </p>


    <p>
      Email: mariagabrielaheleno@gmail.com
    </p>

    <p>
      Linkedin: https://www.linkedin.com/in/maria-gabriela-heleno-0359aa3a1/
    </p>

    <p>
      Github: mghsgab
    </p>
    </p>

    </main>
    
  );
}

export default Home;