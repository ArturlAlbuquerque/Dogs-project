import React from 'react';
import style from './Header.module.css';
import { Link } from 'react-router';
import Dogs from '../Assets/dogs.svg?react';
import { UserContext } from '../../UserContext';

const Header = () => {
  const { data, userLogout } = React.use(UserContext);

  return (
    <header className={style.header}>
      <nav className={`${style.nav} container`}>
        <Link to="/" className={style.logo} aria-label="Dogs - Home">
          <Dogs />
        </Link>
        {data ? (
          <>
            <Link to="/conta" className={style.login} aria-label="Dogs - Conta">
              {data.nome}
            </Link>
            <button onClick={userLogout}>Sair</button>
          </>
        ) : (
          <Link to="/login" className={style.login} aria-label="Dogs - Login">
            Login / Criar
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Header;
