import { Formulario } from '../components/Formulario';
import { Campo } from '../components/Field';

export default function FormularioEspacoPequeno() {
  return <Formulario espacamento="pequeno">
    <Campo rotulo="Nome" name="nome" />
    <Campo rotulo="E-mail" name="email" type="email" />
    <Campo rotulo="Telefone" name="telefone" type="tel" />
  </Formulario>;
}
