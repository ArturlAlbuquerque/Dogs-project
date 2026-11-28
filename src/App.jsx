import React from 'react';
import Radio from './Form/Radio';

const perguntas = [
  {
    pergunta: 'Qual método é utilizado para criar componentes?',
    options: [
      'React.makeComponent()',
      'React.createComponent()',
      'React.createElement()',
    ],
    resposta: 'React.createElement()',
    id: 'p1',
  },
  {
    pergunta: 'Como importamos um componente externo?',
    options: [
      'import Component from "./Component"',
      'require("./Component")',
      'import "./Component"',
    ],
    resposta: 'import Component from "./Component"',
    id: 'p2',
  },
  {
    pergunta: 'Qual hook não é nativo?',
    options: ['useEffect()', 'useFetch()', 'useCallback()'],
    resposta: 'useFetch()',
    id: 'p3',
  },
  {
    pergunta: 'Qual palavra deve ser utilizada para criarmos um hook?',
    options: ['set', 'get', 'use'],
    resposta: 'use',
    id: 'p4',
  },
];

const App = () => {
  const [respostas, setRespostas] = React.useState({
    p1: '',
    p2: '',
    p3: '',
    p4: '',
  });

  const [slide, setSlide] = React.useState(0);

  const [resultadoFinal, setResultadoFinal] = React.useState(null);

  function handleChange({ target }) {
    setRespostas({ ...respostas, [target.id]: target.value });
  }

  function resposta() {
    const resultado = perguntas.filter(
      ({ id, resposta }) => respostas[id] === resposta,
    );

    setResultadoFinal(
      `Você acertou ${resultado.length} de ${perguntas.length}`,
    );
  }

  function handleClick() {
    if (slide < perguntas.length - 1) {
      setSlide(slide + 1);
    } else {
      resposta();
    }
  }

  function repetir() {
    setRespostas({
      p1: '',
      p2: '',
      p3: '',
      p4: '',
    });

    setSlide(0);
    setResultadoFinal(null);
  }

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      {resultadoFinal ? (
        <>
          <p>{resultadoFinal}</p>

          {perguntas.map((pergunta) => (
            <Radio
              key={pergunta.id}
              {...pergunta}
              value={respostas[pergunta.id]}
              onChange={handleChange}
              showResult={true}
            />
          ))}

          <button type="button" onClick={repetir}>
            Repetir
          </button>
        </>
      ) : (
        <>
          {perguntas.map((pergunta, index) => (
            <Radio
              key={pergunta.id}
              active={slide === index}
              value={respostas[pergunta.id]}
              onChange={handleChange}
              {...pergunta}
            />
          ))}
          <button onClick={handleClick}>Próximo</button>
        </>
      )}
    </form>
  );
};

export default App;
