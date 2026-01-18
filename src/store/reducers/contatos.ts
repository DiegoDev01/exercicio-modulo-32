import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Contato } from '../../models/Contato'

interface ContatosState {
    itens: Contato[]
}

const initialState: ContatosState = {
    itens: []
}

const contatosSlice = createSlice({
    name: 'contatos',
    initialState,
    reducers: {
        adicionarContato: (state, action: PayloadAction<Contato>) => {
            state.itens.push(action.payload)
        },
        removerContato: (state, action: PayloadAction<string>) => {
            state.itens = state.itens.filter(contato => contato.id !== action.payload)
        },
        editarContato: (state, action: PayloadAction<Contato>) => {
            const index = state.itens.findIndex(c => c.id === action.payload.id)
            if (index !== -1) {
                state.itens[index] = action.payload
            }
        }
    }
})

export const { adicionarContato, removerContato, editarContato } = contatosSlice.actions
export default contatosSlice.reducer