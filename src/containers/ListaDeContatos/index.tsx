import { useSelector } from 'react-redux'
import { Users, Inbox } from 'lucide-react'
import type { RootState } from '../../store'
import ContatoItem from '../../components/ContatoItem/Index'
import * as S from '../../styles'

const ListaDeContatos = () => {
    const { itens } = useSelector((state: RootState) => state.contatos)

    return (
        <S.ListSection>
            <S.SectionTitle>
                <Users /> Contatos ({itens.length})
            </S.SectionTitle>

            {itens.length === 0 ? (
                <S.EmptyState role="status" aria-live="polite">
                    <Inbox />
                    <p>Nenhum contato adicionado ainda.</p>
                    <p>Adicione um novo contato para começar! 📝</p>
                </S.EmptyState>
            ) : (
                <S.ContatosList role="list" aria-label="Lista de contatos">
                    {itens.map((contato) => (
                        <li key={contato.id} role="listitem">
                            <ContatoItem
                                id={contato.id}
                                nomeCompleto={contato.nomeCompleto}
                                email={contato.email}
                                telefone={contato.telefone}
                            />
                        </li>
                    ))}
                </S.ContatosList>
            )}
        </S.ListSection>
    )
}

export default ListaDeContatos