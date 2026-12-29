import './All.css'
import logo from './assets/logo_header.png'
import mygatun from './assets/mygatun.png'

// icon
import { FiSend, FiArrowRight } from 'react-icons/fi'

function App() {

  return (
    <>
      <header>
        <section className='header'>
          <div className="cercel-in">
            <div className="cercel-out">

              {/* imegas and text header */}
              <div className="logo-text">
                <div className="logo">
                  <img src={logo} alt="my-logo-imeges" />
                </div>
                <div className="text-header">
                  <h3>Gidsadar Kaetikaew</h3>
                  <span>MynickName: DUMP</span>
                </div>
              </div>
              {/* text-message */}
              <section className='head-main'>
                <div className="text-main">
                  <div className="hello">
                    <div className="dos"></div>
                    <h1>Hello, I'm</h1>
                  </div>
                  <div className="head-message">
                    <h1>Gidsadar <span className="typing-name">Kaetikaew</span></h1>
                  </div>
                  <div className="center-message">
                    Computer Science Student & <br/> Aspiring <span>Software Engineer</span>
                  </div>
                  <div className="message-bottom">
                    Passionate about building practical software solutions <br/> and exploring modern technologies to create a better future.
                  </div>
                  <button type="button" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
                    <FiSend aria-hidden="true" />
                    <span>View My Projects</span>
                    <FiArrowRight aria-hidden="true" />
                  </button>
                </div>
                <div className="img-main">
                  <div className="shadow"></div>
                  <img src={mygatun} alt="mygatun" />
                </div>
              </section>
            </div>
          </div>
        </section>
      </header>
    </>
  )
}

export default App
