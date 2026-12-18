# CRUD em React

Sistema de controle de itens com as operações **CRUD** (criar, listar, atualizar e remover). Projeto da disciplina **Desenvolvimento de Aplicações Web Front-End** (IFMG).

## Tecnologias

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/) + React Redux (padrão **Flux**)
- **CSS Modules** (um `*.module.css` por componente)
- **Flexbox** em todo o layout

## Padrão Flux com Redux

```
View (componentes) --dispatch(action)--> Store --reducer--> novo estado --> View
```

- `src/store/itensSlice.js`: estado (`itens`, `idEmEdicao`), actions e reducers
- `src/store/store.js`: store única da aplicação; salva a lista no `localStorage`
- Os componentes leem o estado com `useSelector` e disparam actions com `useDispatch`

| Operação | Action |
|---|---|
| **Create** | `adicionarItem(texto)` |
| **Read** | `selecionarItens` (selector) + `map()` no JSX |
| **Update** | `iniciarEdicao(id)` → `salvarItem({ id, texto })` (ou `cancelarEdicao()`) |
| **Delete** | `removerItem(id)` |

## Componentes

- `App` — página e contador de itens
- `FormularioItem` — input controlado; o botão vira **Salvar**/**Cancelar** no modo edição; valida campo vazio
- `ListaItens` — lista (ou aviso de lista vazia)
- `Item` — um item, com os botões **Atualizar** e **Remover**

## Como executar

```bash
npm install
npm run dev
```

Build de produção: `npm run build` (gera a pasta `dist`).
