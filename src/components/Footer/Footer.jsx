import React from 'react'
import { Heart } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="modern-footer">
      <div className="footer-background">
        <div className="footer-gradient"></div>
        <div className="footer-dots"></div>
      </div>
      
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-info">
            <div className="copyright">
              <span>&copy; 2025 GuruTrack. All Rights Reserved.</span>
            </div>
            <div className="made-by">
              <span>Made by head dev of the</span>
              <Heart size={14} className="heart-icon" />
              <span>Emergent.SH vibe coding platform</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer