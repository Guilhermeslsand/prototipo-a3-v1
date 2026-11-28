import { CampoSelect } from '../components/Field';

export default function ExemploSelectErro() {
  return <CampoSelect rotulo="Cidade" name="cidade" erro="Selecione uma cidade" descricao="Escolha seu destino" defaultValue=""><option value="">Selecione</option><option value="sp">São Paulo</option><option value="rj">Rio de Janeiro</option></CampoSelect>;
}
