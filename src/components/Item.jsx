import { useDispatch, useSelector } from "react-redux";
import { iniciarEdicao, removerItem, selecionarIdEmEdicao } from "../store/itensSlice.js";
import styles from "./Item.module.css";

// Recebe o item por props (dados descem) e dispara actions (ações sobem pela store)
export default function Item({ item }) {
  const dispatch = useDispatch();
  const idEmEdicao = useSelector(selecionarIdEmEdicao);
  const emEdicao = idEmEdicao === item.id;

  return (
    <li className={`${styles.item} ${emEdicao ? styles.emEdicao : ""}`}>
      <span className={styles.texto}>{item.texto}</span>

      <div className={styles.acoes}>
        <button className={styles.editar} onClick={() => dispatch(iniciarEdicao(item.id))}>
          Atualizar
        </button>
        <button className={styles.remover} onClick={() => dispatch(removerItem(item.id))}>
          Remover
        </button>
      </div>
    </li>
  );
}
