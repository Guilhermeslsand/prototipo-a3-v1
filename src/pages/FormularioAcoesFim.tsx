import { Formulario, FormularioAcoes } from '../components/Formulario';
import { Button } from '../components/Button/Button';

export default function FormularioAcoesFim() {
  return <Formulario onSubmit={e => e.preventDefault()}>
    <FormularioAcoes alinhamento="fim">
      <Button type="reset" variante="contorno">Limpar</Button>
      <Button type="submit">Salvar</Button>
    </FormularioAcoes>
  </Formulario>;
}
