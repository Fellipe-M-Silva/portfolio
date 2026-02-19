import './App.css'
import { Header } from './components/Header/Header'

function App() {

  return (
    <>
      <Header />
      <main>
        <div className="wrapper">
          <section id="hero">
            <h1>Portfólio v3 </h1>
            <em>(se ignorar as milhões de versões anteriores)</em>
            <p>O conteúdo ainda não tá internacionalizado com o i18n. acho que só vou quando fechar o layout</p>
          </section>

          <section id="projects">
            <h2>Projetos</h2>
            <p>Ainda não tem nada aqui, tô colocando só pra ver como tá o scroll</p>

            <article>
              <h3>Projeto 1</h3>
              <img src="ashkd" alt="imagem (alt por enquanto)" />
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc commodo efficitur. Sed at felis ac nisl convallis tincidunt. Curabitur a nunc ut enim efficitur varius. Nulla facilisi. Donec in ligula a metus efficitur fermentum. Proin ac odio sed enim commodo tincidunt.</p>
              <ul>
                <li>Tag</li>
                <li>Tag</li>
                <li>Tag</li>
              </ul>
              <button className='btn primary'>Ver mais</button>
            </article>

            <article>
              <h3>Projeto 2</h3>
              <img src="ashkd" alt="imagem (alt por enquanto)" />
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc commodo efficitur. Sed at felis ac nisl convallis tincidunt. Curabitur a nunc ut enim efficitur varius. Nulla facilisi. Donec in ligula a metus efficitur fermentum. Proin ac odio sed enim commodo tincidunt.</p>
              <ul>
                <li>Tag</li>
                <li>Tag</li>
                <li>Tag</li>
              </ul>
              <button className='btn primary'>Ver mais</button>
            </article>

            <article>
              <h3>Projeto 3</h3>
              <img src="ashkd" alt="imagem (alt por enquanto)" />
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc commodo efficitur. Sed at felis ac nisl convallis tincidunt. Curabitur a nunc ut enim efficitur varius. Nulla facilisi. Donec in ligula a metus efficitur fermentum. Proin ac odio sed enim commodo tincidunt.</p>
              <ul>
                <li>Tag</li>
                <li>Tag</li>
                <li>Tag</li>
              </ul>
              <button className='btn primary'>Ver mais</button>
            </article>
          </section>

        </div>
      </main>
    </>
  )
}

export default App
