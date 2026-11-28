import { CampoArquivo } from '../components/Field';

export default function ExemploArquivoSimples() {
  return <CampoArquivo rotulo="Documento" name="documento" accept=".pdf" descricao="Selecione um arquivo de teste." />;
}
