import React from 'react';

const Produto = ({ produto }) => {
  const [dado, setDado] = React.useState(null);
  
  React.useEffect(() => {
    async function fetchProduto() {
      const response = await fetch(
        `https://ranekapi.origamid.dev/json/api/produto/${produto}`,
      );
      const data = await response.json();
      setDado(data);
    }
    if (produto) {
      fetchProduto();
    }
  }, [produto])

  if (dado === null) return null;

  return (
    <>
      <h1>{dado.nome}</h1>
      <p>{dado.preco}</p>
    </>
    );
};

export default Produto;
