import React from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import CardsSection from './components/CardsSection'
import CoursesSection from './components/CoursesSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import './styles/App.css'

function App() {
    return (
        <div className="app" role="application">
            <Header />
            <main role="main">
                <HeroSection />
                <CardsSection />
                <CoursesSection />
                <CTASection />
            </main>
            <Footer />
        </div>
    )
}

export default App
