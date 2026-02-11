import React from 'react'
import '../styles/Footer.css'
import { NAVIGATION_LINKS } from '../utils/links'

export default function Footer() {
    return (
        <footer className="footer" role="contentinfo">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>Pratique+ Enfermagem</h4>
                        <p>Conteúdos úteis e dicas valiosas para enfermeiros e profissionais de saúde.</p>
                    </div>

                    <div className="footer-section">
                        <h4>Links Rápidos</h4>
                        <ul>
                            <li>
                                <a href={NAVIGATION_LINKS.home}>Início</a>
                            </li>
                            <li>
                                <a href={NAVIGATION_LINKS.dicas}>Dicas</a>
                            </li>
                            <li>
                                <a href={NAVIGATION_LINKS.feed}>Feed</a>
                            </li>
                            <li>
                                <a href={NAVIGATION_LINKS.sobre}>Sobre</a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contato</h4>
                        <ul>
                            <li>
                                <a href="mailto:contato@pratiqueenfermagem.com">contato@pratiqueenfermagem.com</a>
                            </li>
                            <li>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                    Instagram
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Pratique+ Enfermagem. Todos os direitos reservados.</p>
                    <p className="footer-disclaimer">
                        Este site fornece informações educacionais. Consulte sempre profissionais de saúde qualificados.
                    </p>
                </div>
            </div>
        </footer>
    )
}
