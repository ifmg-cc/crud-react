import { createSlice, nanoid } from "@reduxjs/toolkit";

// Padrão Flux com Redux:
//   View --(dispatch de uma action)--> Store --(reducer gera o novo estado)--> View
// O createSlice cria as actions e o reducer juntos. Os reducers podem "alterar"
// o state porque o Redux Toolkit usa o Immer, que gera um novo objeto por baixo
// (a imutabilidade continua garantida).

const initialState = {
  itens: [],          // lista de itens: { id, texto }
  idEmEdicao: null,   // id do item sendo editado (null = nenhum)
};

const itensSlice = createSlice({
  name: "itens",
  initialState,
  reducers: {
    // CREATE
    adicionarItem: {
      reducer(state, action) {
        state.itens.push(action.payload);
      },
      // prepare: monta o payload com um id único antes de chegar ao reducer
      prepare(texto) {
        return { payload: { id: nanoid(), texto } };
      },
    },
    // UPDATE (passo 1): marca qual item será editado
    iniciarEdicao(state, action) {
      state.idEmEdicao = action.payload;
    },
    // UPDATE (passo 2): grava o novo texto e sai do modo edição
    salvarItem(state, action) {
      const { id, texto } = action.payload;
      const item = state.itens.find((item) => item.id === id);
      if (item) item.texto = texto;
      state.idEmEdicao = null;
    },
    cancelarEdicao(state) {
      state.idEmEdicao = null;
    },
    // DELETE
    removerItem(state, action) {
      state.itens = state.itens.filter((item) => item.id !== action.payload);
      if (state.idEmEdicao === action.payload) state.idEmEdicao = null;
    },
  },
});

export const {
  adicionarItem,
  iniciarEdicao,
  salvarItem,
  cancelarEdicao,
  removerItem,
} = itensSlice.actions;

// Selectors: funções que leem partes do estado da store
export const selecionarItens = (state) => state.itens.itens;
export const selecionarIdEmEdicao = (state) => state.itens.idEmEdicao;

export default itensSlice.reducer;
