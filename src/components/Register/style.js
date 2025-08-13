import styled from 'styled-components'

export const RegisterContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
`

export const RegisterImg = styled.img`
  width: 400px;
  height: 400px;
`

export const Form = styled.form`
  display: flex;
  flex-diretion: column;
  align-items: flex-start;
`

export const RegisterHeading = styled.h1`
  color: #334155;
  font-family: 'Roboto';
  font-size: 32px;
`

export const InputContainer = styled.div`
  display: flex;
  flex-diretion: column;
  align-items: flex-start;
`

export const Label = styled.label`
  color: #7b8794;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: bold;
  margin-botom: 5px;
`

export const Input = styled.input`
  width: 350px;
  color: #000000;
  font-family: 'Roboto';
  border: 1px solid #cbd5e1;
  padding: 15px;
  margin-bottom: 8px;
  outline: none;
`

export const Select = styled.select`
 color: #000000;
 font-family: 'Roboto';
 border: 1px solid #cbd5e1;
 width: 350px;
 outline: none;
 padding: 15px;
 margin-bottom: 8px;
`

export const RegisterButton = styled.button`
 color: #ffffff;
 background-color: #3b82f6;
 font-family: 'Roboto';
 outline: none;
 padding-left: 20px;
 padding-top: 12px;
 padding-bottom: 12px;
 padding-right: 20px;
 border-radius: 6px;
 border: none;
 margin-top: 20px;
`

export const ErrorMsg = styled.p`
  color: #ff0b37;
  font-size: 16px;
  font-family: 'Roboto';
`

export default RegisterContainer
