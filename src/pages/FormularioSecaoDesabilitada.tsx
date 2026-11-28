import { Formulario, FormularioSecao } from '../components/Formulario';
import { Campo } from '../components/Field';
import { Button } from '../components/Button/Button';

export default function FormularioSecaoDesabilitada() {
  return <Formulario onSubmit={e => e.preventDefault()}>
    <FormularioSecao titulo="Campos bloqueados" disabled>
      <Campo rotulo="Nome" name="nome" />
      <Campo rotulo="E-mail" name="email" type="email" />
      <Button type="submit">Salvar seção</Button>
    </FormularioSecao>
  </Formulario>;
}
