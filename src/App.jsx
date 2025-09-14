import './App.css'
import Footer from './sections/Footer'
import Header from './sections/Header'
import HeroSection from './sections/HeroSection'
import Main from './sections/Main'
import "./math.css";
import MathSection from './sections/MathSection'
import ReviewSection from './sections/ReviewSection'
import ServiceSection from './sections/ServiceSection'

function App() {
  return (
    <div className='text-slate-900 min-h-screen text-sm sm:text-base relative'>
      <Header/>
      <Main>
        <HeroSection/>
        <MathSection/>
        <ReviewSection/>
        <ServiceSection/>
      </Main>
      <Footer/>
    </div>
  )
}

export default App
