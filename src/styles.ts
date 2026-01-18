import styled, { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }

  html, body, #root {
    width: 100%;
    height: 100%;
  }

  body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
  }

  #root {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }
`

export const Container = styled.main`
  width: 100%;
  max-width: 1200px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 80vh;

  @media (max-width: 768px) {
    min-height: 90vh;
  }

  @media (max-width: 480px) {
    min-height: auto;
    border-radius: 16px;
  }
`

export const Header = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 30px;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  h1 {
    font-size: 40px;
    font-weight: 800;
    margin-bottom: 10px;
    letter-spacing: 0.5px;
  }

  p {
    font-size: 15px;
    opacity: 0.9;
    font-weight: 300;
  }

  @media (max-width: 768px) {
    padding: 30px 20px;

    h1 {
      font-size: 28px;
    }

    p {
      font-size: 13px;
    }
  }

  @media (max-width: 480px) {
    padding: 25px 15px;

    h1 {
      font-size: 22px;
    }

    p {
      font-size: 12px;
    }
  }
`

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  flex: 1;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`

export const FormSection = styled.section`
  padding: 40px 30px;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid #e5e7eb;
  }

  @media (max-width: 768px) {
    padding: 25px 20px;
    gap: 16px;
  }

  @media (max-width: 480px) {
    padding: 20px 15px;
  }
`

export const ListSection = styled.section`
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow-y: auto;
  max-height: 60vh;

  @media (max-width: 1024px) {
    max-height: none;
  }

  @media (max-width: 768px) {
    padding: 25px 20px;
    gap: 16px;
  }

  @media (max-width: 480px) {
    padding: 20px 15px;
  }
`

export const SectionTitle = styled.h2`
  color: #1f2937;
  font-size: 22px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 3px solid #667eea;

  svg {
    color: #667eea;
    width: 26px;
    height: 26px;
  }

  @media (max-width: 768px) {
    font-size: 18px;

    svg {
      width: 22px;
      height: 22px;
    }
  }

  @media (max-width: 480px) {
    font-size: 16px;

    svg {
      width: 20px;
      height: 20px;
    }
  }
`

export const Formulario = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 12px;
    font-weight: 700;
    color: #374151;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  input {
    padding: 12px 14px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-size: 14px;
    transition: all 0.3s ease;
    background-color: #f9fafb;

    &:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
      background-color: white;
    }

    &:hover {
      border-color: #d1d5db;
    }

    &::placeholder {
      color: #9ca3af;
    }
  }

  @media (max-width: 768px) {
    gap: 5px;

    label {
      font-size: 11px;
    }

    input {
      padding: 10px 12px;
      font-size: 13px;
    }
  }

  @media (max-width: 480px) {
    input {
      padding: 9px 10px;
      font-size: 12px;
    }
  }
`

export const Botao = styled.button<{ $variant?: 'primary' | 'success' | 'danger' }>`
  padding: 12px 20px;
  font-weight: 700;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  width: 100%;
  background-color: ${props => {
    switch (props.$variant) {
      case 'success':
        return '#10b981'
      case 'danger':
        return '#ef4444'
      default:
        return '#667eea'
    }
  }};

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: 768px) {
    padding: 10px 16px;
    font-size: 11px;

    svg {
      width: 14px;
      height: 14px;
    }
  }

  @media (max-width: 480px) {
    padding: 9px 12px;
    font-size: 10px;
  }
`

export const ContatosList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;

  @media (max-width: 768px) {
    gap: 12px;
  }

  @media (max-width: 480px) {
    gap: 10px;
  }
`

export const ContatoCard = styled.li<{ $isEditing?: boolean }>`
  background-color: ${props => props.$isEditing ? '#f0f4ff' : '#f9fafb'};
  border: 2px solid ${props => props.$isEditing ? '#667eea' : '#e5e7eb'};
  border-radius: 12px;
  padding: 18px;
  transition: all 0.3s ease;

  &:hover {
    border-color: #667eea;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.1);
  }

  h3 {
    color: #1f2937;
    font-size: 15px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;

    svg {
      color: #667eea;
      width: 18px;
      height: 18px;
    }
  }

  p {
    color: #6b7280;
    font-size: 12px;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 8px;

    strong {
      color: #374151;
      font-weight: 600;
      min-width: 70px;
    }

    svg {
      color: #667eea;
      width: 14px;
      height: 14px;
      flex-shrink: 0;
    }
  }

  p:last-of-type {
    margin-bottom: 0;
  }

  input {
    width: 100%;
    padding: 9px 10px;
    margin-bottom: 10px;
    border: 2px solid #e5e7eb;
    border-radius: 6px;
    font-size: 12px;
    transition: all 0.3s ease;

    &:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
    }
  }

  label {
    display: block;
    font-size: 10px;
    font-weight: 700;
    color: #374151;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    margin-bottom: 4px;
  }

  @media (max-width: 768px) {
    padding: 14px;

    h3 {
      font-size: 14px;
    }

    p {
      font-size: 11px;

      strong {
        min-width: 65px;
      }
    }
  }

  @media (max-width: 480px) {
    padding: 12px;

    h3 {
      font-size: 13px;
    }

    p {
      font-size: 10px;

      strong {
        min-width: 55px;
      }
    }
  }
`

export const BotaoGrupo = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 12px;

  ${Botao} {
    width: 100%;
    padding: 10px 12px;
    font-size: 11px;
  }

  @media (max-width: 480px) {
    gap: 6px;

    ${Botao} {
      padding: 8px 10px;
      font-size: 9px;
    }
  }
`

export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 30px;
  color: #9ca3af;

  svg {
    width: 80px;
    height: 80px;
    margin-bottom: 16px;
    opacity: 0.25;
    color: #667eea;
  }

  p {
    font-size: 14px;
    line-height: 1.6;
    margin-bottom: 8px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  @media (max-width: 768px) {
    padding: 40px 20px;

    svg {
      width: 60px;
      height: 60px;
      margin-bottom: 12px;
    }

    p {
      font-size: 12px;
    }
  }

  @media (max-width: 480px) {
    padding: 30px 15px;

    svg {
      width: 50px;
      height: 50px;
    }

    p {
      font-size: 11px;
    }
  }
`