import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { FaLocationDot } from "react-icons/fa6";
import { RiTelegram2Line } from "react-icons/ri";
import { FaWhatsapp } from 'react-icons/fa';
import styles from './footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.waveShape}></div>
      
      <div className={styles.container}>
        <div className={styles.footerGrid}>
      {/* <div className={styles.newsletterColumn}>
            <h3 className={styles.linksHeading}>Newsletter</h3>
            <p className={styles.newsletterText}>Subscribe to get updates on new products and offers</p>
            <form className={styles.newsletterForm}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className={styles.newsletterInput} 
                required 
              />
              <button type="submit" className={styles.newsletterButton}>
                Subscribe
              </button>
            </form>
          </div> */}

          <div className={styles.linksColumn}>
            <h3 className={styles.linksHeading}>FOR MORE</h3>
            <ul className={styles.linksList}>
             
              <li><a href="/about" className={styles.linkItem}>About us</a></li>
              <li><a href="/#" className={styles.linkItem}>What we do</a></li>
              <li><a href="/contact" className={styles.linkItem}>Contact Us</a></li>
              <li><a href="/faq" className={styles.linkItem}>FAQ</a></li>
            </ul>
          </div>
     <div className={styles.brandColumn}>
       
            <p className={styles.tagline}>CONTACT INFO</p>
            
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <FiMail className={styles.contactIcon} />
                <span>contact@gmail.com</span>
              </div>
              <div className={styles.contactItem}>
                <FiPhone className={styles.contactIcon} />
                <span>+251-912-345-678</span>
              </div>
            </div>
          </div>
          <div className={styles.Location__container}>
       
            <p className={styles.Location__tagline}>LOCATION</p>
            
            
              <div className={styles.contactItem}>
                <FaLocationDot className={styles.location} size={20}/>
                <span>Wello sefer, Addis Ababa,Ethiopia</span>
              </div>
              <div className={styles.contactItem}>
            
              </div>
           
          </div>

         
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.socialWrapper}>
            <div className={styles.socialLinks}>
              <a href="https://www.facebook.com/" className={styles.socialLink} aria-label="Facebook"><FiFacebook size={30}/></a>
              <a href="https://www.Twitter.com/" className={styles.socialLink} aria-label="Twitter"><RiTelegram2Line size={30}/></a>
              <a href="https://www.instagram.com/" className={styles.socialLink} aria-label="Instagram"><FiInstagram size={30}/></a>
              <a href="https://www.linkedin.com/" className={styles.socialLink} aria-label="LinkedIn"><FiLinkedin size={30}/></a>
              <a href="https://www.whatsapp.com/" className={styles.socialLink} aria-label="WhatsApp"><FaWhatsapp size={30}/></a>
            </div>
          </div>

          <div className={styles.legalLinks}>
            <span>© {new Date().getFullYear()} Tamrin printing and Advertising</span>
            <span>All Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;