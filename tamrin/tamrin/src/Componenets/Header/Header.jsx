import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaCheck } from 'react-icons/fa';
import styles from './Header.module.css';
import logo from './img/logo.png';


const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();

  // Determine if a services page is active
  const isServiceActive = (servicePath) => {
    return location.pathname === `/services/${servicePath}`;
  };

  const toggleMenu = () => setMobileOpen(!mobileOpen);

  useEffect(() => {
    setLoaded(true);
    
    const handleScroll = () => {
      if (mobileOpen) return;
      
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 100) {
        setScrolled(currentScrollY > lastScrollY);
      } else {
        setScrolled(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, mobileOpen]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', mobileOpen);
    return () => document.body.classList.remove('menu-open');
  }, [mobileOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${loaded ? styles.loaded : ''}`}>
      <div className={styles.logo}>
        <Link className={styles.logoWrapper} to="/">
        
          <img src={logo} alt="Company Logo" />
          <span className={styles.logoText}>Tamrin</span>
        </Link>
             <Link to="/" className={styles.logoBottomText}>Priting & Advertising</Link>
      </div>

      <nav className={`${styles.nav} ${mobileOpen ? styles.open : ''}`}>
        <ul className={styles.navList}>
          <li className={`${styles.navItem} ${location.pathname === '/' ? styles.active : ''}`}>
            <Link to="/">HOME</Link>
          </li>
          
          <li className={`${styles.navItem} ${location.pathname === '/about' ? styles.active : ''}`}>
            <Link to="/about">ABOUT</Link>
          </li>

          {/* Enhanced Services Dropdown */}
          <li className={styles.navItemDropdown}>
            <span className={location.pathname.startsWith('/Services') ? styles.activeParent : ''}>
              SERVICES 
              {/* <FaBars/> */}
              {location.pathname.startsWith('/Services') && (
                <span className={styles.activeIndicator}></span>
              )}
            </span>
            <ul className={styles.dropdownMenu}>
              <li className={isServiceActive('printing') ? styles.activeService : ''}>
                <Link to="/Services/printing">
                  {isServiceActive('web')}
                  Printing
                </Link>
              </li>
              <li className={isServiceActive('Product') ? styles.activeService : ''}>
                <Link to="/Services/Product">
                  {isServiceActive('Product')}
                  Product
                </Link>
              </li>
              <li className={isServiceActive('Shop') ? styles.activeService : ''}>
                <Link to="/Services/Shop" >
                  {isServiceActive('Shop')}
                  Shop
                </Link>
              </li>
            </ul>
          </li>

          <li className={`${styles.navItem} ${location.pathname === '/Contact' ? styles.active : ''}`}>
            <Link to="/Contact" className={styles.header__Link}>CONTACT</Link>
          </li>
        </ul>
      </nav>

      <button 
        className={styles.mobileToggle} 
        onClick={toggleMenu} 
        aria-label="Toggle navigation"
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <FaTimes size={30}/> : <FaBars size={30}/>}
      </button>
   
    </header>
    
  );
};

export default Header;