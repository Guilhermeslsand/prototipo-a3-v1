import { CampoRadio } from '../components/Field';

export default function ExemploRadioErro() {
  return <CampoRadio rotulo="Confirmar opção" name="opcao" value="sim" required erro="Selecione uma opção." />;
}
