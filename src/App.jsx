import { useSelector } from "react-redux";
import { selecionarItens } from "./store/itensSlice.js";
import FormularioItem from "./components/FormularioItem.jsx";
import ListaItens from "./components/ListaItens.jsx";
import styles from "./App.module.css";

export default function App() {
  const itens = useSelector(selecionarItens);

  return (
    <main className={styles.pagina}>
      <section className={styles.cartao}>
        <header className={styles.cabecalho}>
          <h1 className={styles.titulo}>Controle de Itens</h1>
          <span className={styles.contador}>
            {itens.length} {itens.length === 1 ? "item" : "itens"}
          </span>
        </header>

        <FormularioItem />
        <ListaItens />
      </section>

      <footer className={styles.rodape}>
        CRUD em React · Redux Toolkit · CSS Modules · Flexbox
      </footer>
    </main>
  );
}
