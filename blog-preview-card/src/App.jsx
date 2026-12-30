import heroImg from './assets/Blog-Image.jpg'
import Greg from './assets/Greg.webp'
import './App.css'

function App() {
  return(
    <>
    <section className="hero">
      <div className="hero-content">
    <div>
    <img  className="hero-img" src={heroImg} alt="Hero" />
    </div>
    <div>
      <p className="hero-text">Learning</p>
    </div>
    <div>
      <p className="hero-p">Published 21 Dec 2023</p>
    </div>
    <div>
      <h1 className="hero-h1">HTML & CSS foundations</h1>
    </div>
    <div>
      <p className="hero-p2">These languages are the backbone of every website, defining structure, content and presentation.</p>
    </div>
    <div className="hero-author">
    <div className="hero-author-img">
      <img src={Greg} alt="Greg Hooper" />
    </div>
    <div>
      <h1 className="hero-author-name">Greg Hooper</h1>
    </div>

    </div>
      </div>

    </section>
    <footer className="attribution">
    Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
    Coded by <a href="#">Eluaka Augustine Nonso</a>.
  </footer>
    </>
  )
}

export default App
