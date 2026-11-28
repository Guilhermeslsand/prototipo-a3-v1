import { Formulario, FormularioAcoes } from '../components/Formulario';
import { Button } from '../components/Button/Button';

export default function FormularioAcoesCentro() {
  return <Formulario onSubmit={e => e.preventDefault()}>
    <FormularioAcoes alinhamento="centro">
      <Button type="reset" variante="contorno">Limpar</Button>
      <Button type="submit">Salvar</Button>
    </FormularioAcoes>
  </Formulario>;
}
