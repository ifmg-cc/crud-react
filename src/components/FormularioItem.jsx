import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  adicionarItem,
  salvarItem,
  cancelarEdicao,
  selecionarItens,
  selecionarIdEmEdicao,
} from "../store/itensSlice.js";
import styles from "./FormularioItem.module.css";

export default function FormularioItem() {
  const dispatch = useDispatch();
  const itens = useSelector(selecionarItens);
  const idEmEdicao = useSelector(selecionarIdEmEdicao);

  // O texto digitado é estado local do componente (input controlado)
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");
  const campo = useRef(null);

  const emEdicao = idEmEdicao !== null;

  // Ao clicar em "Editar", o texto do item vai para o input
  useEffect(() => {
    if (emEdicao) {
      const item = itens.find((item) => item.id === idEmEdicao);
      setTexto(item ? item.texto : "");
      setErro("");
      campo.current.focus();
    }
    // só roda quando muda o item em edição
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idEmEdicao]);

  function handleSubmit(e) {
    e.preventDefault(); // não recarrega a página

    const valor = texto.trim();
    if (valor === "") {
      setErro("Digite o nome do item.");
      campo.current.focus();
      return;
    }

    if (emEdicao) {
      dispatch(salvarItem({ id: idEmEdicao, texto: valor }));
    } else {
      dispatch(adicionarItem(valor));
    }

    setTexto("");
    setErro("");
    campo.current.focus();
  }

  function handleCancelar() {
    dispatch(cancelarEdicao());
    setTexto("");
    setErro("");
  }

  return (
    <form className={styles.formulario} onSubmit={handleSubmit} noValidate>
      <div className={styles.linha}>
        <input
          ref={campo}
          className={`${styles.campo} ${erro ? styles.campoInvalido : ""}`}
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            setErro("");
          }}
          placeholder={emEdicao ? "Novo nome do item" : "Ex.: Banana"}
          aria-label="Nome do item"
        />

        <button type="submit" className={styles.botaoPrincipal}>
          {emEdicao ? "Salvar" : "Adicionar"}
        </button>

        {emEdicao && (
          <button type="button" className={styles.botaoSecundario} onClick={handleCancelar}>
            Cancelar
          </button>
        )}
      </div>

      {erro && <p className={styles.erro}>{erro}</p>}
    </form>
  );
}
