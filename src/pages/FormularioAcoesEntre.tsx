import { Formulario, FormularioAcoes } from '../components/Formulario';
import { Button } from '../components/Button/Button';

export default function FormularioAcoesEntre() {
  return <Formulario onSubmit={e => e.preventDefault()}>
    <FormularioAcoes alinhamento="entre">
      <Button type="reset" variante="contorno">Limpar</Button>
      <Button type="submit">Salvar</Button>
    </FormularioAcoes>
  </Formulario>;
}
