import React from 'react';
import { Link } from 'react-router';
import Input from '../Forms/Input';
import Button from '../Forms/Button';
import useForm from '../../Hooks/useForm';
import { UserContext } from '../../../UserContext';

const LoginForm = () => {
  const username = useForm();
  const password = useForm();

  const { userLogin } = React.use(UserContext);

  async function HandleSubmit(event) {
    event.preventDefault();
    if (username.validate() && password.validate()) {
      try {
        userLogin(username.value, password.value);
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
