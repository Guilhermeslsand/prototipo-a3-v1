import FormularioLogin from '../pages/FormularioLogin';
import codeFormularioLogin from '../pages/FormularioLogin.tsx?raw';
import FormularioCadastro from '../pages/FormularioCadastro';
import codeFormularioCadastro from '../pages/FormularioCadastro.tsx?raw';
import FormularioModalRodape from '../pages/FormularioModalRodape';
import codeFormularioModalRodape from '../pages/FormularioModalRodape.tsx?raw';
import FormularioModalInterno from '../pages/FormularioModalInterno';
import codeFormularioModalInterno from '../pages/FormularioModalInterno.tsx?raw';
import FormularioPassageiros from '../pages/FormularioPassageiros';
import codeFormularioPassageiros from '../pages/FormularioPassageiros.tsx?raw';
import FormularioCompleto from '../pages/FormularioCompleto';
import codeFormularioCompleto from '../pages/FormularioCompleto.tsx?raw';
import FormularioControlado from '../pages/FormularioControlado';
import codeFormularioControlado from '../pages/FormularioControlado.tsx?raw';
import FormularioEstilosLegados from '../pages/FormularioEstilosLegados';
import codeFormularioEstilosLegados from '../pages/FormularioEstilosLegados.tsx?raw';
import FormularioEspacoPequeno from '../pages/FormularioEspacoPequeno';
import codeFormularioEspacoPequeno from '../pages/FormularioEspacoPequeno.tsx?raw';
import FormularioEspacoMedio from '../pages/FormularioEspacoMedio';
import codeFormularioEspacoMedio from '../pages/FormularioEspacoMedio.tsx?raw';
import FormularioEspacoGrande from '../pages/FormularioEspacoGrande';
import codeFormularioEspacoGrande from '../pages/FormularioEspacoGrande.tsx?raw';
import FormularioColunas1 from '../pages/FormularioColunas1';
import codeFormularioColunas1 from '../pages/FormularioColunas1.tsx?raw';
import FormularioColunas2 from '../pages/FormularioColunas2';
import codeFormularioColunas2 from '../pages/FormularioColunas2.tsx?raw';
import FormularioColunas3 from '../pages/FormularioColunas3';
import codeFormularioColunas3 from '../pages/FormularioColunas3.tsx?raw';
import FormularioColunas4 from '../pages/FormularioColunas4';
import codeFormularioColunas4 from '../pages/FormularioColunas4.tsx?raw';
import FormularioAcoesInicio from '../pages/FormularioAcoesInicio';
import codeFormularioAcoesInicio from '../pages/FormularioAcoesInicio.tsx?raw';
import FormularioAcoesCentro from '../pages/FormularioAcoesCentro';
import codeFormularioAcoesCentro from '../pages/FormularioAcoesCentro.tsx?raw';
import FormularioAcoesFim from '../pages/FormularioAcoesFim';
import codeFormularioAcoesFim from '../pages/FormularioAcoesFim.tsx?raw';
import FormularioAcoesEntre from '../pages/FormularioAcoesEntre';
import codeFormularioAcoesEntre from '../pages/FormularioAcoesEntre.tsx?raw';
import FormularioSecaoSimples from '../pages/FormularioSecaoSimples';
import codeFormularioSecaoSimples from '../pages/FormularioSecaoSimples.tsx?raw';
import FormularioSecaoTitulo from '../pages/FormularioSecaoTitulo';
import codeFormularioSecaoTitulo from '../pages/FormularioSecaoTitulo.tsx?raw';
import FormularioSecaoDescricao from '../pages/FormularioSecaoDescricao';
import codeFormularioSecaoDescricao from '../pages/FormularioSecaoDescricao.tsx?raw';
import FormularioSecaoCompleta from '../pages/FormularioSecaoCompleta';
import codeFormularioSecaoCompleta from '../pages/FormularioSecaoCompleta.tsx?raw';
import FormularioSecaoDesabilitada from '../pages/FormularioSecaoDesabilitada';
import codeFormularioSecaoDesabilitada from '../pages/FormularioSecaoDesabilitada.tsx?raw';
import type { CatalogPage } from './types';
const page: CatalogPage = {
  id: 'formulario', name: 'Formulario', category: 'Formulários',
  description: 'Formulário composável com campos livres, seções, colunas responsivas, ações, validação e integração com Modal.',
  componentPath: 'src/components/Formulario/Formulario.tsx',
  note: 'O formulário aceita children e atributos nativos de form. A página define estado, validação e regras de negócio. Cada novo exemplo é uma página TSX real em src/pages, usada tanto na demonstração quanto no código copiável.',
  demos: [
  { title: "Login · formulário simples · validação nativa", Preview: FormularioLogin, code: codeFormularioLogin },
  { title: "Cadastro · seções · duas colunas · reset", Preview: FormularioCadastro, code: codeFormularioCadastro },
  { title: "Modal · formulário com botão submit no rodapé externo", Preview: FormularioModalRodape, code: codeFormularioModalRodape },
  { title: "Modal · ações dentro do formulário", Preview: FormularioModalInterno, code: codeFormularioModalInterno },
  { title: "Campos dinâmicos · adicionar e remover passageiros", Preview: FormularioPassageiros, code: codeFormularioPassageiros },
  { title: "Todos os tipos de campo · FormData · arquivo · checkbox · radio", Preview: FormularioCompleto, code: codeFormularioCompleto },
  { title: "Formulário controlado · validação personalizada · mensagem de erro", Preview: FormularioControlado, code: codeFormularioControlado },
  { title: "Compatibilidade · controles HTML com CSS original", Preview: FormularioEstilosLegados, code: codeFormularioEstilosLegados },
  { title: "Espaçamento · pequeno", Preview: FormularioEspacoPequeno, code: codeFormularioEspacoPequeno },
  { title: "Espaçamento · medio", Preview: FormularioEspacoMedio, code: codeFormularioEspacoMedio },
  { title: "Espaçamento · grande", Preview: FormularioEspacoGrande, code: codeFormularioEspacoGrande },
  { title: "Grupo · 1 coluna(s) · responsivo", Preview: FormularioColunas1, code: codeFormularioColunas1 },
  { title: "Grupo · 2 coluna(s) · responsivo", Preview: FormularioColunas2, code: codeFormularioColunas2 },
  { title: "Grupo · 3 coluna(s) · responsivo", Preview: FormularioColunas3, code: codeFormularioColunas3 },
  { title: "Grupo · 4 coluna(s) · responsivo", Preview: FormularioColunas4, code: codeFormularioColunas4 },
  { title: "Ações · alinhamento inicio", Preview: FormularioAcoesInicio, code: codeFormularioAcoesInicio },
  { title: "Ações · alinhamento centro", Preview: FormularioAcoesCentro, code: codeFormularioAcoesCentro },
  { title: "Ações · alinhamento fim", Preview: FormularioAcoesFim, code: codeFormularioAcoesFim },
  { title: "Ações · alinhamento entre", Preview: FormularioAcoesEntre, code: codeFormularioAcoesEntre },
  { title: "Seção · sem título nem descrição", Preview: FormularioSecaoSimples, code: codeFormularioSecaoSimples },
  { title: "Seção · com título", Preview: FormularioSecaoTitulo, code: codeFormularioSecaoTitulo },
  { title: "Seção · com descrição", Preview: FormularioSecaoDescricao, code: codeFormularioSecaoDescricao },
  { title: "Seção · com título e descrição", Preview: FormularioSecaoCompleta, code: codeFormularioSecaoCompleta },
  { title: "Seção · desabilitada · fieldset nativo", Preview: FormularioSecaoDesabilitada, code: codeFormularioSecaoDesabilitada }
  ]
};
export default page;
