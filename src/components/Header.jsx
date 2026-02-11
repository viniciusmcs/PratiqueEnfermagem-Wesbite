import React, { useState, useEffect, useRef } from 'react'
import '../styles/Header.css'
import { HOTMART_URL, NAVIGATION_LINKS } from '../utils/links'
import logoPratique from '../assets/images-temp/logo-pratique.svg'

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const headerRef = useRef(null)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true)
                if (headerRef.current) {
                    headerRef.current.classList.add('scrolled')
                }
            } else {
                setIsScrolled(false)
                if (headerRef.current) {
                    headerRef.current.classList.remove('scrolled')
                }
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen)
    }

    const handleNavClick = () => {
        setMobileMenuOpen(false)
    }

    const scrollToTop = (e) => {
        e.preventDefault()
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    const openHotmart = (e) => {
        e.preventDefault()
        window.open(HOTMART_URL, '_blank', 'noopener,noreferrer')
    }

    return (
        <header className="header" ref={headerRef} role="banner">
            <div className="header-container">
                {/* Logo */}
                <button className="logo" onClick={scrollToTop} aria-label="Voltar ao topo" title="Voltar ao topo">
                    <img src={logoPratique} alt="Pratique+ Enfermagem" className="logo-img" />
                </button>

                {/* Menu Desktop */}
                <nav className="nav-desktop" aria-label="Menu principal">
                    <ul>
                        <li>
                            <a href={NAVIGATION_LINKS.home} onClick={handleNavClick}>
                                Início
                            </a>
                        </li>
                        <li>
                            <a href={NAVIGATION_LINKS.dicas} onClick={handleNavClick}>
                                Dicas
                            </a>
                        </li>
                        <li>
                            <a href={NAVIGATION_LINKS.feed} onClick={handleNavClick}>
                                Feed
                            </a>
                        </li>
                        <li>
                            <a href={NAVIGATION_LINKS.sobre} onClick={handleNavClick}>
                                Sobre
                            </a>
                        </li>
                        <li>
                            <a href={NAVIGATION_LINKS.contato} onClick={handleNavClick}>
                                Contato
                            </a>
                        </li>
                    </ul>
                </nav>

                {/* Botão Hotmart Desktop */}
                <button
                    className="btn-hotmart-desktop"
                    onClick={openHotmart}
                    aria-label="Veja nosso curso na Hotmart"
                >
                    Veja nosso curso
                </button>

                {/* Botão Hambúrguer Mobile */}
                <button
                    className="hamburger"
                    onClick={toggleMobileMenu}
                    aria-label="Abrir menu mobile"
                    aria-expanded={mobileMenuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* Menu Mobile */}
            {mobileMenuOpen && (
                <nav className="nav-mobile" aria-label="Menu mobile">
                    <ul>
                        <li>
                            <a href={NAVIGATION_LINKS.home} onClick={handleNavClick}>
                                Início
                            </a>
                        </li>
                        <li>
                            <a href={NAVIGATION_LINKS.dicas} onClick={handleNavClick}>
                                Dicas
                            </a>
                        </li>
                        <li>
                            <a href={NAVIGATION_LINKS.feed} onClick={handleNavClick}>
                                Feed
                            </a>
                        </li>
                        <li>
                            <a href={NAVIGATION_LINKS.sobre} onClick={handleNavClick}>
                                Sobre
                            </a>
                        </li>
                        <li>
                            <a href={NAVIGATION_LINKS.contato} onClick={handleNavClick}>
                                Contato
                            </a>
                        </li>
                        <li>
                            <button className="btn-hotmart-mobile" onClick={openHotmart}>
                                Veja nosso curso
                            </button>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    )
}
