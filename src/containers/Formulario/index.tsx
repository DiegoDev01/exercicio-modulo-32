import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Plus } from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'
import * as S from '../../styles'
import { adicionarContato } from '../../store/reducers/contatos'

const Formulario = () => {
    const dispatch = useDispatch()
    const [nomeCompleto, setNomeCompleto] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')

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

        setTelefone(formatado)
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!nomeCompleto.trim() || !email.trim() || !telefone.trim()) {
            alert('Por favor, preencha todos os campos!')
            return
        }

        const apenasNumeros = telefone.replace(/\D/g, '')

        if (apenasNumeros.length < 10) {
            alert('Telefone deve ter no mínimo 10 dígitos!')
            return
        }

        if (apenasNumeros.length > 11) {
            alert('Telefone deve ter no máximo 11 dígitos!')
            return
        }

        dispatch(
            adicionarContato({
                id: uuidv4(),
                nomeCompleto,
                email,
                telefone: apenasNumeros 
            })
        )

        setNomeCompleto('')
        setEmail('')
        setTelefone('')
    }

    return (
        <S.FormSection>
            <S.SectionTitle>
                <Plus /> Novo Contato
            </S.SectionTitle>

            <S.Formulario onSubmit={handleSubmit} noValidate>
                <S.InputGroup>
                    <label htmlFor="form-nome">Nome Completo</label>
                    <input
                        id="form-nome"
                        name="nomeCompleto"
                        type="text"
                        placeholder="Ex: João Silva"
                        value={nomeCompleto}
                        onChange={(e) => setNomeCompleto(e.target.value)}
                        autoComplete="name"
                        required
                        aria-label="Nome Completo"
                    />
                </S.InputGroup>

                <S.InputGroup>
                    <label htmlFor="form-email">E-mail</label>
                    <input
                        id="form-email"
                        name="email"
                        type="email"
                        placeholder="Ex: joao@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                        aria-label="E-mail"
                    />
                </S.InputGroup>

                <S.InputGroup>
                    <label htmlFor="form-telefone">Telefone</label>
                    <input
                        id="form-telefone"
                        name="telefone"
                        type="tel"
                        placeholder="(XX) XXXXX-XXXX"
                        value={telefone}
                        onChange={handleTelefoneChange}
                        autoComplete="tel-national"
                        required
                        aria-label="Telefone"
                        maxLength={15}
                    />
                </S.InputGroup>

                <S.Botao type="submit" aria-label="Adicionar novo contato">
                    + Adicionar
                </S.Botao>
            </S.Formulario>
        </S.FormSection>
    )
}

export default Formulario