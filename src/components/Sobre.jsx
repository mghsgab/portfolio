import { trajetoria } from '../data/sobre'

const habilidades = ['Discovery', 'Prototipação', 'Figma', 'React', 'Python', 'C++', 'Análise de dados']

export default function Sobre() {
  return (
    <>
      <div className="wrap listra" aria-hidden="true">
        <div />
      </div>
      <section id="sobre" className="wrap sobre-secao" aria-labelledby="titulo-sobre">
        <div className="cartao sobre">
          <span className="mono">Sobre</span>
          <h2 id="titulo-sobre" className="disp">
            Entender antes de <span>construir.</span>
          </h2>
          <p>
            Comecei no técnico em Multimídias, onde design e tecnologia se misturaram pela primeira vez. Hoje curso
            Sistemas de Informação no CIn/UFPE e sou Product Tech Lead no CITi: o apoio técnico do time de Produto,
            do discovery com o cliente ao que dá para construir.
          </p>
          <ul className="chips" aria-label="Ferramentas e áreas">
            {habilidades.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <ol className="trajetoria" aria-label="Trajetória">
          {trajetoria.map((t) => (
            <li key={t.titulo} className={`cartao etapa etapa--${t.tema}`}>
              <div className="etapa__topo">
                <span className="mono">{t.periodo}</span>
                <h3>{t.titulo}</h3>
                <span className="etapa__lugar">{t.lugar}</span>
              </div>
              <p className="etapa__fiz">{t.fiz}</p>
              <div>
                <h4 className="mono">Metodologias e o que aprendi</h4>
                <ul className="metodos">
                  {t.metodologias.map((m) => (
                    <li key={m.nome}>
                      <strong>{m.nome}</strong>
                      <span>{m.texto}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
