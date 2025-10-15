// import React from 'react'
// import"./Footer.css"

// function Footer() {
//   return (
//     <div className='footer'>
//       &Copy; Copyright V-Shop
      
//     </div>
//   )
// }

// export default Footer
import React, { useState } from "react";
import "./Footer.css";
import { FaEnvelope, FaWhatsapp, FaChevronUp, FaChevronDown } from "react-icons/fa";

function Footer() {
  const [showFooter, setShowFooter] = useState(false);

  return (
    <div className="footer-container">
      {/* الزر اللي بيظهر ويخفي الفوتر */}
      <button
        className="footer-toggle"
        onClick={() => setShowFooter(!showFooter)}
      >
        {showFooter ? <FaChevronDown /> : <FaChevronUp />}
      </button>

      {/* الفوتر الكامل */}
      {showFooter && (
        <div className="footer">
          <p>© 2025 V-Shop. All rights reserved.</p>
          <div className="footer-links">
            <a
              href="mailto:mohamedahmedmohamed11@gmail.com"
              className="email-link"
            >
              <FaEnvelope /> mohamedahmedmohamed11@gmail.com
            </a>
            <a
              href="https://wa.me/201104236943"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-link"
            >
              <FaWhatsapp /> +20 110 423 6943
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default Footer;
