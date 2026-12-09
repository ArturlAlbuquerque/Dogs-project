import React from 'react';
import { Link } from 'react-router';

const LoginForm = () => {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');

  function HandleSubmit(event) {
    event.preventDefault();
    async function fetchData() {
      const response = await fetch('https://dogsapi.origamid.dev/json/jwt-auth/v1/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });
      const json = await response.json();
      console.log(json);
    }
    fetchData();
  }

  return (
    <section>
      <h1>Login</h1>
      <form action="" onSubmit={HandleSubmit}>
        <input type="text" value={username} onChange={({target}) => setUsername(target.value)} />
        <input type="password" value={password} onChange={({target}) => setPassword(target.value)} />
        <button type="submit">Entrar</button>
      </form>
      <Link to="/login/criar">Cadastro</Link>
      <Link to="/login/perdeu">Perdeu a Senha?</Link>
      <Link to="/login/resetar">Resetar Senha</Link>
    </section>
  );
};

export default LoginForm;
