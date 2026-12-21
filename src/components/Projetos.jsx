import { useRef, useState } from 'react'
import { pastas } from '../data/projetos'
import { Externo } from './Enfeites'

const externo = (url) => /^https?:\/\//.test(url)

function Projeto({ p }) {
  return (
    <li>
      <article className="projeto">
        <div className="projeto__capa">
          {p.capa ? (
            <img src={p.capa} alt="" width="1200" height="800" loading="lazy" decoding="async" />
          ) : (
            <span className="disp projeto__palavra" aria-hidden="true">
              {p.palavra}
            </span>
          )}
          <div className="projeto__fita" aria-hidden="true" />
        </div>
        <div className="projeto__corpo">
          <span className="mono projeto__meta">{p.meta}</span>
          <h4>{p.nome}</h4>
          {p.stack && (
            <ul className="stack" aria-label="Linguagens e tecnologias">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          <dl className="ficha">
            <dt>O quê</dt>
            <dd>{p.oque}</dd>
            <dt>Meu papel</dt>
            <dd>{p.papel}</dd>
            <dt>Entrega</dt>
            <dd>{p.entrega}</dd>
          </dl>
          {p.link &&
            (externo(p.link) ? (
              <a className="projeto__botao" href={p.link} target="_blank" rel="noopener noreferrer">
                {p.linkTexto} <Externo />
                <span className="sr"> (abre em nova aba)</span>
              </a>
            ) : (
              <a className="projeto__botao" href={p.link}>
                {p.linkTexto} <span aria-hidden="true">→</span>
              </a>
            ))}
        </div>
      </article>
    </li>
  )
}

export default function Projetos() {
  const [ativa, setAtiva] = useState(0)
  const abas = useRef([])
  const pasta = pastas[ativa]

  const escolher = (i) => setAtiva(i)

  // Setas, Home e End trocam de pasta, como um conjunto de abas.
  function teclado(e) {
    const ultimo = pastas.length - 1
    const proxima = { ArrowRight: ativa + 1, ArrowLeft: ativa - 1, Home: 0, End: ultimo }[e.key]
    if (proxima === undefined) return
    e.preventDefault()
    const i = (proxima + pastas.length) % pastas.length
    escolher(i)
    abas.current[i]?.focus()
    abas.current[i]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  return (
    <section id="projetos" className="wrap projetos" aria-labelledby="titulo-projetos">
      <div className="titulo-secao">
        <h2 id="titulo-projetos" className="disp">
          Projetos
        </h2>
        <span className="mono">Escolha uma pasta</span>
      </div>

      <div>
        <div role="tablist" aria-label="Pastas de projetos" className="abas" onKeyDown={teclado}>
          {pastas.map((f, i) => {
            const sel = i === ativa
            return (
              <button
                key={f.id}
                ref={(el) => (abas.current[i] = el)}
                type="button"
                role="tab"
                id={`aba-${f.id}`}
                aria-selected={sel}
                aria-controls="pasta-aberta"
                tabIndex={sel ? 0 : -1}
                className="aba"
                style={{ '--aba-bg': sel ? f.cor : f.aba, '--aba-tinta': sel ? f.tinta : '#2A1420' }}
                onClick={() => escolher(i)}
              >
                {f.nome} <span className="aba__n">{String(f.projetos.length).padStart(2, '0')}</span>
              </button>
            )
          })}
        </div>

        <div
          id="pasta-aberta"
          role="tabpanel"
          aria-labelledby={`aba-${pasta.id}`}
          className={`pasta${pasta.tinta === '#F6F1E4' ? ' no-escuro' : ''}`}
          style={{ '--pasta-cor': pasta.cor, '--pasta-tinta': pasta.tinta, '--pasta-brilho': pasta.brilho }}
        >
          <div className="pasta__brilho" aria-hidden="true" />
          <div className="pasta__topo">
            <h3 className="disp">{pasta.nome}</h3>
            <span className="mono">{pasta.desc}</span>
          </div>
          <ul className="grade">
            {pasta.projetos.map((p) => (
              <Projeto key={p.nome + p.meta} p={p} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
