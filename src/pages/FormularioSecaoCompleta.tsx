import { Formulario, FormularioSecao } from '../components/Formulario';
import { Campo } from '../components/Field';
import { Button } from '../components/Button/Button';

export default function FormularioSecaoCompleta() {
  return <Formulario onSubmit={e => e.preventDefault()}>
    <FormularioSecao titulo="Dados pessoais" descricao="Preencha os dados abaixo.">
      <Campo rotulo="Nome" name="nome" />
      <Campo rotulo="E-mail" name="email" type="email" />
      <Button type="submit">Salvar seção</Button>
    </FormularioSecao>
  </Formulario>;
}
