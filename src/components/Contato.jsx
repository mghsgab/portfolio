import { contato } from '../data/projetos'
import { Externo } from './Enfeites'

export default function Contato() {
  const fora = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <section id="contato" className="wrap contato" aria-labelledby="titulo-contato">
      <div className="contato__onda" aria-hidden="true" />
      <div className="contato__caixa no-escuro">
        <div className="contato__anel" aria-hidden="true" />
        <h2 id="titulo-contato" className="disp">
          Vamos
          <br />
          conversar?
        </h2>
        <div className="contato__links">
          <a className="botao botao--claro" href={`mailto:${contato.email}`}>
            E-mail <Externo />
          </a>
          <a className="botao botao--azul" href={contato.linkedin} {...fora}>
            LinkedIn <Externo />
            <span className="sr"> (abre em nova aba)</span>
          </a>
          <a className="botao botao--musgo" href={contato.github} {...fora}>
            GitHub <Externo />
            <span className="sr"> (abre em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
