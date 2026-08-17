import { Link } from "react-router-dom"

import nave from "../assets/nave.png";
import cin from "../assets/cin.png";
import citi from "../assets/citi.png";

function Sobre() {
  return (
    <main className="about-page">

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


      <section className="about-hero">

        <div className="about-hero-content">

          <p className="about-label">
            SOBRE MIM
          </p>

          <h1>
            Tecnologia,
            <br />
            design e criatividade.
          </h1>

          <p className="about-intro">
            Sou estudante de Sistemas de Informação no Centro de
            Informática da Universidade Federal de Pernambuco (UFPE),
            apaixonada por tecnologia e pela criação de soluções
            digitais que unem funcionalidade, criatividade e uma boa
            experiência para as pessoas. Atualmente faço parte do CITi, empresa júnior do CIn, atuando na
  área de Produto com foco em Discovery, UX/UI Design e desenvolvimento
  de soluções digitais.
          </p>

        </div>

      </section>


     <section className="about-visual">

  <div className="about-visual-text">

    <span>
      MINHA TRAJETÓRIA
    </span>
 
          <p>
            Minha trajetória na tecnologia começou durante o curso de
            Multimídia na ETE Cícero Dias, onde tive contato com
            diferentes áreas da criação digital e comecei a desenvolver
            projetos relacionados a design, jogos e aplicativos.
          </p>

          <p>
            Durante essa formação, participei do desenvolvimento de
            projetos que envolveram criação de interfaces, experiências
            digitais e desenvolvimento de jogos, incluindo trabalhos
            utilizando conceitos de game design, programação e Pixel Art.
          </p>

          <p>
            Atualmente, curso Sistemas de Informação na UFPE, no Centro
            de Informática, ampliando minha formação em programação,
            tecnologia e desenvolvimento de sistemas.
          </p>


  </div>


  <div className="floating-logos">

    <div className="floating-logo logo-nave">
      <img
        src={nave}
        alt="NAVE Recife"
      />
    </div>

    <div className="floating-logo logo-cin">
      <img
        src={cin}
        alt="Centro de Informática da UFPE"
      />
    </div>

    <div className="floating-logo logo-citi">
      <img
        src={citi}
        alt="CITi"
      />
    </div>

  </div>

</section>


      <section className="about-section about-section-dark">

        <div className="about-section-title">

          <span>02</span>

          <h2>
            O que me interessa
          </h2>

        </div>


        <div className="interests-grid">

          <article className="interest-card">

            <span className="interest-number">
              01
            </span>

            <h3>
              UX/UI Design
            </h3>

            <p>
              Tenho interesse em criar interfaces intuitivas,
              funcionais e visualmente interessantes, pensando
              principalmente na experiência de quem utiliza o produto.
            </p>

          </article>


          <article className="interest-card">

            <span className="interest-number">
              02
            </span>

            <h3>
              Desenvolvimento
            </h3>

            <p>
              Gosto de entender como as ideias se transformam em
              sistemas e aplicações reais, explorando programação
              e desenvolvimento de produtos digitais.
            </p>

          </article>


          <article className="interest-card">

            <span className="interest-number">
              03
            </span>

            <h3>
              Dados
            </h3>

            <p>
              Análise de dados, visualização de informações e
              utilização de dados para apoiar decisões e gerar
              insights para produtos e soluções.
            </p>

          </article>


          <article className="interest-card">

            <span className="interest-number">
              04
            </span>

            <h3>
              Produto Digital
            </h3>

            <p>
              Tenho interesse em descobrir problemas, entender
              necessidades dos usuários e transformar essas descobertas
              em soluções digitais.
            </p>

          </article>

        </div>

      </section>


      <section className="about-section">

        <div className="about-section-title">

          <span>03</span>

          <h2>
            Habilidades
          </h2>

        </div>


        <div className="skills-container">

          <div className="skill-group">

            <h3>
              Design
            </h3>

            <div className="skill-tags">

              <span>UX/UI</span>
              <span>Figma</span>
              <span>Design de Interfaces</span>
              <span>Game Design</span>
              <span>Pixel Art</span>

            </div>

          </div>


          <div className="skill-group">

            <h3>
              Desenvolvimento
            </h3>

            <div className="skill-tags">

              <span>Python</span>
              <span>C++</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Git</span>

            </div>

          </div>


          <div className="skill-group">

            <h3>
              Produto
            </h3>

            <div className="skill-tags">

              <span>Discovery</span>
              <span>Pesquisa com usuários</span>
              <span>UX Research</span>
              <span>Prototipação</span>

            </div>

          </div>

        </div>

      </section>


      <section className="about-section about-section-dark">

        <div className="about-section-title">

          <span>04</span>

          <h2>
            O que busco
          </h2>

        </div>


        <div className="about-text about-goals">

          <p>
            Quero continuar desenvolvendo minhas habilidades em
            tecnologia e design, explorando diferentes áreas do
            desenvolvimento de produtos digitais.
          </p>

          <p>
            Tenho interesse em trabalhar em projetos que envolvam
            tecnologia, criatividade e impacto, aprendendo com
            diferentes pessoas e transformando problemas reais em
            soluções úteis.
          </p>

        </div>

      </section>


{/* =========================
    CONTATO
========================= */}

<section className="about-contact">

  <div className="about-contact-text">

    <p className="about-label">
      VAMOS CONVERSAR?
    </p>

    <h2>
      Entre em contato.
    </h2>

    <p>
      Estou sempre aberta a conhecer novos projetos,
      oportunidades e pessoas interessadas em tecnologia,
      produto e design.
    </p>

  </div>


  <div className="contact-links">

    <a
      href="mailto:mariagabrielaheleno@gmail.com"
      className="contact-link"
    >
      <span>Email</span>
      <span className="contact-arrow">↗</span>
    </a>


    <a
      href="https://github.com/mghsgab"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      <span>GitHub</span>
      <span className="contact-arrow">↗</span>
    </a>


    <a
      href="https://www.linkedin.com/in/maria-gabriela-heleno-0359aa3a1/"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      <span>LinkedIn</span>
      <span className="contact-arrow">↗</span>
    </a>

  </div>

</section>

    </main>
  );
}

export default Sobre;