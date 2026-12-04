import React from 'react';
import styles from './Produtos.module.css';
import Head from './Head';
import { Link } from 'react-router';

const Produtos = () => {
  const [produtos, setProdutos] = React.useState(null);

  React.useEffect(() => {
    async function fetchProdutos() {
      try {
        const response = await fetch(
          'https://ranekapi.origamid.dev/json/api/produto',
        );
        const data = await response.json();
        setProdutos(data);
      } catch (error) {
        console.error('Error fetching produtos:', error);
      }
    }

    fetchProdutos();
  }, []);

  if (!produtos) return null;
  return (
    <section className={`${styles.produtos} animeLeft`}>
      <Head title="Renek | Produtos" description="Confira nossos produtos." />
      {produtos.map((produto) => (
        <Link to={`/produto/${produto.id}`} key={produto.id}>
          <img src={produto.fotos[0].src} alt={produto.fotos[0].titulo} />
          <h1 className={styles.nome}>{produto.nome}</h1>
        </Link>
      ))}
    </section>
  );
};

export default Produtos;
