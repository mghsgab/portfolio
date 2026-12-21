import Topo from '../components/Topo'
import Projetos from '../components/Projetos'
import Sobre from '../components/Sobre'
import Contato from '../components/Contato'
import Rodape from '../components/Rodape'

export default function Home() {
  return (
    <>
      <a className="pular" href="#projetos">
        Pular para os projetos
      </a>
      <Topo />
      <main id="conteudo">
        <div className="wrap" aria-hidden="true">
          <div className="mono faixa">Discovery ✦ UX/UI ✦ Produto ✦ Desenvolvimento ✦ Dados ✦ Jogos ✦ Prototipação</div>
        </div>
        <Projetos />
        <Sobre />
        <Contato />
      </main>
      <Rodape />
    </>
  )
}
