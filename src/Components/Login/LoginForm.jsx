import React from 'react';
import { Link } from 'react-router';
import Input from '../Forms/Input';
import Button from '../Forms/Button';
import useForm from '../../Hooks/useForm';
import { TOKEN_POST, USER_GET } from '../../api';

const LoginForm = () => {
  const username = useForm();
  const password = useForm();

  React.useEffect(() => {
    const token = window.localStorage.getItem('token');
    if (token) {
      getUser(token);
    }
  }, []);

  async function getUser(token) {
    const { url, options } = USER_GET(token);
    const response = await fetch(url, options);
    const json = await response.json();
    console.log(json);
  }

  async function HandleSubmit(event) {
    event.preventDefault();

    if (username.validate() && password.validate()) {
      const { url, options } = TOKEN_POST({
        username: username.value,
        password: password.value,
      });

      try {
        const response = await fetch(url, options);
        const json = await response.json();
        window.localStorage.setItem('token', json.token);
        getUser(json.token);
      } catch (error) {
        console.error('Erro na requisição:', error);
      }
    }
  }

  return (
    <section>
      <h1>Login</h1>
      <form action="" onSubmit={HandleSubmit}>
        <Input label="Usuário" type="text" name="username" {...username} />
        <Input label="Senha" type="password" name="password" {...password} />
        <Button>Entrar</Button>
      </form>
      <Link to="/login/criar">Cadastro</Link>
      <Link to="/login/perdeu">Perdeu a Senha?</Link>
      <Link to="/login/resetar">Resetar Senha</Link>
    </section>
  );
};

export default LoginForm;
