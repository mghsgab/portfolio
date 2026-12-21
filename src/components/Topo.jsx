import foto from '../assets/maria-gabriela.webp'
import { Estrela, Explosao } from './Enfeites'

export default function Topo() {
  return (
    <section className="topo no-escuro" aria-labelledby="titulo-topo">
      <div className="topo__anel topo__anel--1" aria-hidden="true" />
      <div className="topo__anel topo__anel--2" aria-hidden="true" />
      <svg className="topo__onda" aria-hidden="true" viewBox="0 0 1440 800" preserveAspectRatio="none">
        <filter id="desfoque">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <path d="M-60 640 C 260 420, 420 760, 700 560 S 1120 260, 1500 420" fill="none" stroke="#D98AB0" strokeWidth="54" filter="url(#desfoque)" />
      </svg>
      <svg className="topo__grao" aria-hidden="true">
        <filter id="grao">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grao)" />
      </svg>

      <header className="wrap cabecalho">
        <a href="#conteudo" className="marca">
          Maria Gabriela <Estrela />
        </a>
        <nav aria-label="Seções" className="menu">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <div className="wrap topo__corpo">
        <div className="topo__texto">
          <span className="mono" style={{ color: '#F2DCE3' }}>
            Portfólio / 2026 — Recife, PE
          </span>
          <h1 id="titulo-topo" className="disp topo__titulo">
            Maria
            <br />
            Gabriela<span>.</span>
          </h1>
          <p className="topo__intro">
            Product Tech Lead no CITi e estudante de Sistemas de Informação no CIn/UFPE. Transito entre produto, design e
            tecnologia — e gosto de entender o problema antes de construir a solução.
          </p>
          <div className="acoes">
            <a href="#projetos" className="botao botao--claro">
              Ver projetos <span aria-hidden="true">↓</span>
            </a>
            <a href="#sobre" className="botao botao--contorno">
              Sobre mim
            </a>
          </div>
        </div>

        <div className="foto">
          <div className="foto__luz" aria-hidden="true" />
          <img src={foto} alt="Maria Gabriela sorrindo, de blusa preta" width="720" height="900" fetchPriority="high" />
          <Explosao className="foto__estrela" />
        </div>
      </div>
      <div className="recorte" aria-hidden="true" />
    </section>
  )
}
