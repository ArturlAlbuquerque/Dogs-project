import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router';
import { UserContext } from '../../../UserContext';
import MinhasFotos from '../../Assets/feed.svg?react';
import Estatisticas from '../../Assets/estatisticas.svg?react';
import AdicionarFoto from '../../Assets/adicionar.svg?react';
import Sair from '../../Assets/sair.svg?react';
import styles from './UserHeaderNav.module.css';
import useMedia from '../../Hooks/useMedia';

const UserHeaderNavContent = () => {
  const mobile = useMedia('(max-width: 40rem)');
  const [mobileMenu, setMobileMenu] = React.useState(false);
  const [previousPathname, setPreviousPathname] = React.useState(
    useLocation().pathname,
  );
  const { pathname } = useLocation();
  const { userLogout } = React.use(UserContext);
  const navigate = useNavigate();
  const navRef = React.useRef(null);
  const mobileButtonRef = React.useRef(null);

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setMobileMenu(false);
  }

  React.useEffect(() => {
    function handleClickOutside(event) {
      if (
        navRef.current &&
        !navRef.current.contains(event.target) &&
        !mobileButtonRef.current?.contains(event.target)
      ) {
        setMobileMenu(false);
      }
    }

    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  React.useEffect(() => {
    mobileButtonRef.current?.blur();
  }, [pathname]);

  function handleLogout() {
    userLogout();
    navigate('/login');
  }

  function handleNavigation() {
    setMobileMenu(false);
  }

  return (
    <>
      {mobile && (
        <button
          ref={mobileButtonRef}
          aria-label="Menu"
          className={`${styles.mobileButton} ${mobileMenu && styles.mobileButtonActive}`}
          onClick={() => {
            setMobileMenu(!mobileMenu);
            mobileButtonRef.current?.blur();
          }}
        ></button>
      )}
      <nav
        ref={navRef}
        className={`${mobile ? styles.navMobile : styles.nav} ${mobileMenu && styles.navMobileActive}`}
      >
        <NavLink to="/conta" end onClick={handleNavigation}>
          <MinhasFotos />
          {mobile && 'Minhas Fotos'}
        </NavLink>
        <NavLink to="/conta/estatisticas" onClick={handleNavigation}>
          <Estatisticas />
          {mobile && 'Estatísticas'}
        </NavLink>
        <NavLink to="/conta/postar" onClick={handleNavigation}>
          <AdicionarFoto />
          {mobile && 'Adicionar Foto'}
        </NavLink>
        <button onClick={handleLogout}>
          <Sair />
          {mobile && 'Sair'}
        </button>
      </nav>
    </>
  );
};

export default UserHeaderNavContent;
