import { configureStore } from "@reduxjs/toolkit";
import itensReducer from "./itensSlice.js";

const CHAVE = "crud-react-itens";

// Carrega os itens salvos no navegador (se houver)
function carregarEstado() {
  try {
    const salvo = localStorage.getItem(CHAVE);
    if (salvo === null) return undefined;
    return { itens: { itens: JSON.parse(salvo), idEmEdicao: null } };
  } catch {
    return undefined;
  }
}

// Store única da aplicação (padrão Flux: uma só fonte da verdade)
export const store = configureStore({
  reducer: {
    itens: itensReducer,
  },
  preloadedState: carregarEstado(),
});

// Sempre que o estado muda, salva a lista no localStorage
store.subscribe(() => {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(store.getState().itens.itens));
  } catch {
    // sem localStorage (ex.: modo privado): a lista só não é salva
  }
});
