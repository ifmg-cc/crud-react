import { useSelector } from "react-redux";
import { selecionarItens } from "../store/itensSlice.js";
import Item from "./Item.jsx";
import styles from "./ListaItens.module.css";

// READ: lê a lista da store e renderiza um <Item> para cada elemento
export default function ListaItens() {
  const itens = useSelector(selecionarItens);

  if (itens.length === 0) {
    return <p className={styles.vazio}>Nenhum item cadastrado.</p>;
  }

  return (
    <ul className={styles.lista}>
      {itens.map((item) => (
        <Item key={item.id} item={item} />
      ))}
    </ul>
  );
}
