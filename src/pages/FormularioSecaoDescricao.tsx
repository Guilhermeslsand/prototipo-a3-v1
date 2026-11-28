import { Formulario, FormularioSecao } from '../components/Formulario';
import { Campo } from '../components/Field';
import { Button } from '../components/Button/Button';

export default function FormularioSecaoDescricao() {
  return <Formulario onSubmit={e => e.preventDefault()}>
    <FormularioSecao descricao="Campos adicionais.">
      <Campo rotulo="Nome" name="nome" />
      <Campo rotulo="E-mail" name="email" type="email" />
      <Button type="submit">Salvar seção</Button>
    </FormularioSecao>
  </Formulario>;
}
