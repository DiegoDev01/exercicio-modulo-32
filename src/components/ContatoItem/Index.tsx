import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Mail, Phone, User } from 'lucide-react'
import type { Contato } from '../../models/Contato'
import { removerContato, editarContato } from '../../store/reducers/contatos'
import * as S from '../../styles'

const ContatoItem = ({ nomeCompleto, email, telefone, id }: Contato) => {
    const dispatch = useDispatch()
    const [estaEditando, setEstaEditando] = useState(false)
    const [novoNome, setNovoNome] = useState(nomeCompleto)
    const [novoEmail, setNovoEmail] = useState(email)
    const [novoTelefone, setNovoTelefone] = useState(
        formatarTelefone(telefone)
    )

    function formatarTelefone(apenasNumeros: string): string {
        if (apenasNumeros.length === 10) {
            return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 6)}-${apenasNumeros.slice(6)}`
        } else if (apenasNumeros.length === 11) {
            return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 7)}-${apenasNumeros.slice(7)}`
        }
        return apenasNumeros
    }

    const handleTelefoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let valor = e.target.value
        const apenasNumeros = valor.replace(/\D/g, '')
        const limitado = apenasNumeros.slice(0, 11)

        let formatado = ''
        if (limitado.length > 0) {
            if (limitado.length <= 2) {
                formatado = `(${limitado}`
            } else if (limitado.length <= 6) {
                formatado = `(${limitado.slice(0, 2)}) ${limitado.slice(2)}`
            } else if (limitado.length <= 10) {
                formatado = `(${limitado.slice(0, 2)}) ${limitado.slice(2, 6)}-${limitado.slice(6)}`
            } else {
                formatado = `(${limitado.slice(0, 2)}) ${limitado.slice(2, 7)}-${limitado.slice(7)}`
            }
        }

        setNovoTelefone(formatado)
    }

    const salvarEdicao = () => {
        if (!novoNome.trim() || !novoEmail.trim() || !novoTelefone.trim()) {
            alert('Preencha todos os campos!')
            return
        }

        const apenasNumeros = novoTelefone.replace(/\D/g, '')

        if (apenasNumeros.length < 10) {
            alert('Telefone deve ter no mínimo 10 dígitos!')
            return
        }

        if (apenasNumeros.length > 11) {
            alert('Telefone deve ter no máximo 11 dígitos!')
            return
        }

        dispatch(
            editarContato({
                id,
                nomeCompleto: novoNome,
                email: novoEmail,
                telefone: apenasNumeros
            })
        )
        setEstaEditando(false)
    }

    const cancelarEdicao = () => {
        setNovoNome(nomeCompleto)
        setNovoEmail(email)
        setNovoTelefone(formatarTelefone(telefone))
        setEstaEditando(false)
    }

    const handleDelete = () => {
        if (confirm('Tem certeza que deseja remover este contato?')) {
            dispatch(removerContato(id))
        }
    }

    const nomeIdEdit = `edit-nome-${id}`
    const emailIdEdit = `edit-email-${id}`
    const telefoneIdEdit = `edit-telefone-${id}`

    const telefonFormatado = formatarTelefone(telefone)

    return (
        <S.ContatoCard $isEditing={estaEditando}>
            {estaEditando ? (
                <>
                    <S.InputGroup>
                        <label htmlFor={nomeIdEdit}>Nome Completo</label>
                        <input
                            id={nomeIdEdit}
                            name={`nome-${id}`}
                            type="text"
                            value={novoNome}
                            onChange={(e) => setNovoNome(e.target.value)}
                            placeholder="Nome Completo"
                            autoComplete="name"
                            aria-label="Editar Nome Completo"
                        />
                    </S.InputGroup>

                    <S.InputGroup>
                        <label htmlFor={emailIdEdit}>E-mail</label>
                        <input
                            id={emailIdEdit}
                            name={`email-${id}`}
                            type="email"
                            value={novoEmail}
                            onChange={(e) => setNovoEmail(e.target.value)}
                            placeholder="E-mail"
                            autoComplete="email"
                            aria-label="Editar E-mail"
                        />
                    </S.InputGroup>

                    <S.InputGroup>
                        <label htmlFor={telefoneIdEdit}>Telefone</label>
                        <input
                            id={telefoneIdEdit}
                            name={`telefone-${id}`}
                            type="tel"
                            value={novoTelefone}
                            onChange={handleTelefoneChange}
                            placeholder="(XX) XXXXX-XXXX"
                            autoComplete="tel-national"
                            aria-label="Editar Telefone"
                            maxLength={15}
                        />
                    </S.InputGroup>

                    <S.BotaoGrupo>
                        <S.Botao
                            type="button"
                            $variant="success"
                            onClick={salvarEdicao}
                            aria-label="Salvar alterações do contato"
                        >
                            ✓ Salvar
                        </S.Botao>
                        <S.Botao
                            type="button"
                            $variant="danger"
                            onClick={cancelarEdicao}
                            aria-label="Cancelar edição do contato"
                        >
                            ✕ Cancelar
                        </S.Botao>
                    </S.BotaoGrupo>
                </>
            ) : (
                <>
                    <h3>
                        <User /> {nomeCompleto}
                    </h3>
                    <p>
                        <Mail /> <strong>Email:</strong> {email}
                    </p>
                    <p>
                        <Phone /> <strong>Tel:</strong> {telefonFormatado}
                    </p>
                    <S.BotaoGrupo>
                        <S.Botao
                            type="button"
                            onClick={() => setEstaEditando(true)}
                            aria-label={`Editar contato ${nomeCompleto}`}
                        >
                            ✎ Editar
                        </S.Botao>
                        <S.Botao
                            type="button"
                            $variant="danger"
                            onClick={handleDelete}
                            aria-label={`Remover contato ${nomeCompleto}`}
                        >
                            🗑 Remover
                        </S.Botao>
                    </S.BotaoGrupo>
                </>
            )}
        </S.ContatoCard>
    )
}

export default ContatoItem