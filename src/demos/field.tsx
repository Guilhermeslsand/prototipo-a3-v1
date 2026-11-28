import ExemploSelectPadrao from '../pages/ExemploSelectPadrao';
import codeExemploSelectPadrao from '../pages/ExemploSelectPadrao.tsx?raw';
import ExemploSelectMultiplo from '../pages/ExemploSelectMultiplo';
import codeExemploSelectMultiplo from '../pages/ExemploSelectMultiplo.tsx?raw';
import ExemploSelectErro from '../pages/ExemploSelectErro';
import codeExemploSelectErro from '../pages/ExemploSelectErro.tsx?raw';
import ExemploSelectDesabilitado from '../pages/ExemploSelectDesabilitado';
import codeExemploSelectDesabilitado from '../pages/ExemploSelectDesabilitado.tsx?raw';
import ExemploTextareaPadrao from '../pages/ExemploTextareaPadrao';
import codeExemploTextareaPadrao from '../pages/ExemploTextareaPadrao.tsx?raw';
import ExemploTextareaErro from '../pages/ExemploTextareaErro';
import codeExemploTextareaErro from '../pages/ExemploTextareaErro.tsx?raw';
import ExemploTextareaSomenteLeitura from '../pages/ExemploTextareaSomenteLeitura';
import codeExemploTextareaSomenteLeitura from '../pages/ExemploTextareaSomenteLeitura.tsx?raw';
import ExemploTextareaDesabilitado from '../pages/ExemploTextareaDesabilitado';
import codeExemploTextareaDesabilitado from '../pages/ExemploTextareaDesabilitado.tsx?raw';
import ExemploCheckboxPadrao from '../pages/ExemploCheckboxPadrao';
import codeExemploCheckboxPadrao from '../pages/ExemploCheckboxPadrao.tsx?raw';
import ExemploCheckboxDesabilitado from '../pages/ExemploCheckboxDesabilitado';
import codeExemploCheckboxDesabilitado from '../pages/ExemploCheckboxDesabilitado.tsx?raw';
import ExemploCheckboxErro from '../pages/ExemploCheckboxErro';
import codeExemploCheckboxErro from '../pages/ExemploCheckboxErro.tsx?raw';
import ExemploRadioGrupo from '../pages/ExemploRadioGrupo';
import codeExemploRadioGrupo from '../pages/ExemploRadioGrupo.tsx?raw';
import ExemploRadioErro from '../pages/ExemploRadioErro';
import codeExemploRadioErro from '../pages/ExemploRadioErro.tsx?raw';
import ExemploArquivoSimples from '../pages/ExemploArquivoSimples';
import codeExemploArquivoSimples from '../pages/ExemploArquivoSimples.tsx?raw';
import ExemploArquivoMultiplo from '../pages/ExemploArquivoMultiplo';
import codeExemploArquivoMultiplo from '../pages/ExemploArquivoMultiplo.tsx?raw';
import ExemploArquivoErro from '../pages/ExemploArquivoErro';
import codeExemploArquivoErro from '../pages/ExemploArquivoErro.tsx?raw';
import ExemploArquivoDesabilitado from '../pages/ExemploArquivoDesabilitado';
import codeExemploArquivoDesabilitado from '../pages/ExemploArquivoDesabilitado.tsx?raw';
import ExemploRangePadrao from '../pages/ExemploRangePadrao';
import codeExemploRangePadrao from '../pages/ExemploRangePadrao.tsx?raw';
import ExemploRangeDesabilitado from '../pages/ExemploRangeDesabilitado';
import codeExemploRangeDesabilitado from '../pages/ExemploRangeDesabilitado.tsx?raw';
import ExemploRangeControlado from '../pages/ExemploRangeControlado';
import codeExemploRangeControlado from '../pages/ExemploRangeControlado.tsx?raw';
import ExemploSelectControlado from '../pages/ExemploSelectControlado';
import codeExemploSelectControlado from '../pages/ExemploSelectControlado.tsx?raw';
import ExemploTextareaControlado from '../pages/ExemploTextareaControlado';
import codeExemploTextareaControlado from '../pages/ExemploTextareaControlado.tsx?raw';
import ExemploCheckboxControlado from '../pages/ExemploCheckboxControlado';
import codeExemploCheckboxControlado from '../pages/ExemploCheckboxControlado.tsx?raw';
import ExemploRadioControlado from '../pages/ExemploRadioControlado';
import codeExemploRadioControlado from '../pages/ExemploRadioControlado.tsx?raw';
import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Campo } from '../components/Field/Field';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <Campo rotulo="E-mail" type="email" placeholder="ana@email.com" />
  );
}

function Example1() {
  return (
    <Campo rotulo="E-mail" type="email" placeholder="ana@email.com" icone={<Mail size={18} />} />
  );
}

function Example2() {
  return (
    <Campo rotulo="E-mail" type="email" placeholder="ana@email.com" descricao="Utilize seu e-mail pessoal." />
  );
}

function Example3() {
  return (
    <Campo rotulo="E-mail" type="email" placeholder="ana@email.com" descricao="Utilize seu e-mail pessoal." icone={<Mail size={18} />} />
  );
}

function Example4() {
  return (
    <Campo rotulo="E-mail" type="email" placeholder="ana@email.com" erro="E-mail inválido" />
  );
}

function Example5() {
  return (
    <Campo rotulo="E-mail" type="email" placeholder="ana@email.com" erro="E-mail inválido" icone={<Mail size={18} />} />
  );
}

function Example6() {
  return (
    <Campo rotulo="E-mail" type="email" placeholder="ana@email.com" erro="E-mail inválido" descricao="Utilize seu e-mail pessoal." />
  );
}

function Example7() {
  return (
    <Campo rotulo="E-mail" type="email" placeholder="ana@email.com" erro="E-mail inválido" descricao="Utilize seu e-mail pessoal." icone={<Mail size={18} />} />
  );
}

function Example8() {
  return (
    <Campo rotulo="text" type="text" />
  );
}

function Example9() {
  return (
    <Campo rotulo="email" type="email" />
  );
}

function Example10() {
  return (
    <Campo rotulo="password" type="password" />
  );
}

function Example11() {
  return (
    <Campo rotulo="number" type="number" />
  );
}

function Example12() {
  return (
    <Campo rotulo="date" type="date" />
  );
}

function Example13() {
  return (
    <Campo rotulo="datetime-local" type="datetime-local" />
  );
}

function Example14() {
  return (
    <Campo rotulo="time" type="time" />
  );
}

function Example15() {
  return (
    <Campo rotulo="month" type="month" />
  );
}

function Example16() {
  return (
    <Campo rotulo="week" type="week" />
  );
}

function Example17() {
  return (
    <Campo rotulo="tel" type="tel" />
  );
}

function Example18() {
  return (
    <Campo rotulo="url" type="url" />
  );
}

function Example19() {
  return (
    <Campo rotulo="search" type="search" />
  );
}

function Example20() {
  return (
    <Campo rotulo="color" type="color" />
  );
}

function Example21() {
  return (
    <Campo rotulo="file" type="file" />
  );
}

function Example22() {
  return (
    <Campo rotulo="range" type="range" defaultValue="50" />
  );
}

function Example23() {
  return (
    <Campo rotulo="checkbox" type="checkbox" />
  );
}

function Example24() {
  return (
    <Campo rotulo="radio" type="radio" />
  );
}

function Example25() {
  return (
    <Campo rotulo="hidden" type="hidden" />
  );
}

function Example26() {
  return (
    <Campo rotulo="button" type="button" value="Ação" />
  );
}

function Example27() {
  return (
    <Campo rotulo="submit" type="submit" value="Ação" />
  );
}

function Example28() {
  return (
    <Campo rotulo="reset" type="reset" value="Ação" />
  );
}

function Example29() {
  return (
    <Campo rotulo="image" type="image" src={portrait} alt="Enviar" />
  );
}

function Example30() {
  return (
    <Campo rotulo="Campo" disabled defaultValue="Bloqueado" />
  );
}

function Example31() {
  return (
    <Campo rotulo="Campo" readOnly defaultValue="Imutável" />
  );
}

function Example32() {
  return (
    <Campo rotulo="Campo" required autoComplete="name" />
  );
}

function Example33() {
  return (
    <Campo rotulo="Campo" id="campo-exemplo" />
  );
}

function Example34() {
  return (
    <Campo rotulo="Campo" minLength={2} maxLength={20} />
  );
}

function Example35() {
  return (
    <Campo rotulo="Campo" type="number" min={1} max={10} step={1} />
  );
}

function Example36() {
  return (
    <Campo rotulo="Campo" type="file" multiple accept="image/*" />
  );
}

function Example37() {
  const [nome, setNome] = useState("Ana");
  return (
    <><Campo rotulo="Nome" value={nome} onChange={e => setNome(e.target.value)} /><p>Valor: {nome}</p></>
  );
}

const page: CatalogPage = { ...{"id": "field", "name": "Field / Campo e controles", "category": "Formulários", "description": "Campo de entrada com rótulo, erro, descrição, ícone e atributos nativos.", "componentPath": "src/components/Field/Field.tsx"}, demos: [
{ title: "Erro 0 · descrição 0 · ícone 0", Preview: Example0, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"E-mail\" type=\"email\" placeholder=\"ana@email.com\" />\n  );\n}\n" },
{ title: "Erro 0 · descrição 0 · ícone 1", Preview: Example1, code: "import { Mail } from 'lucide-react';\nimport { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"E-mail\" type=\"email\" placeholder=\"ana@email.com\" icone={<Mail size={18} />} />\n  );\n}\n" },
{ title: "Erro 0 · descrição 1 · ícone 0", Preview: Example2, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"E-mail\" type=\"email\" placeholder=\"ana@email.com\" descricao=\"Utilize seu e-mail pessoal.\" />\n  );\n}\n" },
{ title: "Erro 0 · descrição 1 · ícone 1", Preview: Example3, code: "import { Mail } from 'lucide-react';\nimport { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"E-mail\" type=\"email\" placeholder=\"ana@email.com\" descricao=\"Utilize seu e-mail pessoal.\" icone={<Mail size={18} />} />\n  );\n}\n" },
{ title: "Erro 1 · descrição 0 · ícone 0", Preview: Example4, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"E-mail\" type=\"email\" placeholder=\"ana@email.com\" erro=\"E-mail inválido\" />\n  );\n}\n" },
{ title: "Erro 1 · descrição 0 · ícone 1", Preview: Example5, code: "import { Mail } from 'lucide-react';\nimport { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"E-mail\" type=\"email\" placeholder=\"ana@email.com\" erro=\"E-mail inválido\" icone={<Mail size={18} />} />\n  );\n}\n" },
{ title: "Erro 1 · descrição 1 · ícone 0", Preview: Example6, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"E-mail\" type=\"email\" placeholder=\"ana@email.com\" erro=\"E-mail inválido\" descricao=\"Utilize seu e-mail pessoal.\" />\n  );\n}\n" },
{ title: "Erro 1 · descrição 1 · ícone 1", Preview: Example7, code: "import { Mail } from 'lucide-react';\nimport { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"E-mail\" type=\"email\" placeholder=\"ana@email.com\" erro=\"E-mail inválido\" descricao=\"Utilize seu e-mail pessoal.\" icone={<Mail size={18} />} />\n  );\n}\n" },
{ title: "Tipo HTML · text", Preview: Example8, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"text\" type=\"text\" />\n  );\n}\n" },
{ title: "Tipo HTML · email", Preview: Example9, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"email\" type=\"email\" />\n  );\n}\n" },
{ title: "Tipo HTML · password", Preview: Example10, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"password\" type=\"password\" />\n  );\n}\n" },
{ title: "Tipo HTML · number", Preview: Example11, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"number\" type=\"number\" />\n  );\n}\n" },
{ title: "Tipo HTML · date", Preview: Example12, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"date\" type=\"date\" />\n  );\n}\n" },
{ title: "Tipo HTML · datetime-local", Preview: Example13, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"datetime-local\" type=\"datetime-local\" />\n  );\n}\n" },
{ title: "Tipo HTML · time", Preview: Example14, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"time\" type=\"time\" />\n  );\n}\n" },
{ title: "Tipo HTML · month", Preview: Example15, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"month\" type=\"month\" />\n  );\n}\n" },
{ title: "Tipo HTML · week", Preview: Example16, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"week\" type=\"week\" />\n  );\n}\n" },
{ title: "Tipo HTML · tel", Preview: Example17, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"tel\" type=\"tel\" />\n  );\n}\n" },
{ title: "Tipo HTML · url", Preview: Example18, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"url\" type=\"url\" />\n  );\n}\n" },
{ title: "Tipo HTML · search", Preview: Example19, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"search\" type=\"search\" />\n  );\n}\n" },
{ title: "Tipo HTML · color", Preview: Example20, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"color\" type=\"color\" />\n  );\n}\n" },
{ title: "Tipo HTML · file", Preview: Example21, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"file\" type=\"file\" />\n  );\n}\n" },
{ title: "Tipo HTML · range", Preview: Example22, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"range\" type=\"range\" defaultValue=\"50\" />\n  );\n}\n" },
{ title: "Tipo HTML · checkbox", Preview: Example23, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"checkbox\" type=\"checkbox\" />\n  );\n}\n" },
{ title: "Tipo HTML · radio", Preview: Example24, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"radio\" type=\"radio\" />\n  );\n}\n" },
{ title: "Tipo HTML · hidden", Preview: Example25, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"hidden\" type=\"hidden\" />\n  );\n}\n" },
{ title: "Tipo HTML · button", Preview: Example26, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"button\" type=\"button\" value=\"Ação\" />\n  );\n}\n" },
{ title: "Tipo HTML · submit", Preview: Example27, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"submit\" type=\"submit\" value=\"Ação\" />\n  );\n}\n" },
{ title: "Tipo HTML · reset", Preview: Example28, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"reset\" type=\"reset\" value=\"Ação\" />\n  );\n}\n" },
{ title: "Tipo HTML · image", Preview: Example29, code: "import { portrait } from '../demos/data';\nimport { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"image\" type=\"image\" src={portrait} alt=\"Enviar\" />\n  );\n}\n" },
{ title: "Desabilitado", Preview: Example30, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"Campo\" disabled defaultValue=\"Bloqueado\" />\n  );\n}\n" },
{ title: "Somente leitura", Preview: Example31, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"Campo\" readOnly defaultValue=\"Imutável\" />\n  );\n}\n" },
{ title: "Obrigatório", Preview: Example32, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"Campo\" required autoComplete=\"name\" />\n  );\n}\n" },
{ title: "ID explícito", Preview: Example33, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"Campo\" id=\"campo-exemplo\" />\n  );\n}\n" },
{ title: "Limite de caracteres", Preview: Example34, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"Campo\" minLength={2} maxLength={20} />\n  );\n}\n" },
{ title: "Número com limites", Preview: Example35, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"Campo\" type=\"number\" min={1} max={10} step={1} />\n  );\n}\n" },
{ title: "Arquivo múltiplo", Preview: Example36, code: "import { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  return (\n    <Campo rotulo=\"Campo\" type=\"file\" multiple accept=\"image/*\" />\n  );\n}\n" },
{ title: "Controlado", Preview: Example37, code: "import { useState } from 'react';\nimport { Campo } from '../components/Field/Field';\n\nexport default function ExemploPage() {\n  const [nome, setNome] = useState(\"Ana\");\n  return (\n    <><Campo rotulo=\"Nome\" value={nome} onChange={e => setNome(e.target.value)} /><p>Valor: {nome}</p></>\n  );\n}\n" }
,
  { title: "CampoSelect · padrão · opção inicial", Preview: ExemploSelectPadrao, code: codeExemploSelectPadrao },
  { title: "CampoSelect · múltipla seleção", Preview: ExemploSelectMultiplo, code: codeExemploSelectMultiplo },
  { title: "CampoSelect · erro e descrição", Preview: ExemploSelectErro, code: codeExemploSelectErro },
  { title: "CampoSelect · desabilitado", Preview: ExemploSelectDesabilitado, code: codeExemploSelectDesabilitado },
  { title: "CampoTextarea · padrão · limite de caracteres", Preview: ExemploTextareaPadrao, code: codeExemploTextareaPadrao },
  { title: "CampoTextarea · erro", Preview: ExemploTextareaErro, code: codeExemploTextareaErro },
  { title: "CampoTextarea · somente leitura", Preview: ExemploTextareaSomenteLeitura, code: codeExemploTextareaSomenteLeitura },
  { title: "CampoTextarea · desabilitado", Preview: ExemploTextareaDesabilitado, code: codeExemploTextareaDesabilitado },
  { title: "CampoCheckbox · desmarcado e marcado", Preview: ExemploCheckboxPadrao, code: codeExemploCheckboxPadrao },
  { title: "CampoCheckbox · desabilitado marcado e desmarcado", Preview: ExemploCheckboxDesabilitado, code: codeExemploCheckboxDesabilitado },
  { title: "CampoCheckbox · obrigatório · erro", Preview: ExemploCheckboxErro, code: codeExemploCheckboxErro },
  { title: "CampoRadio · opções exclusivas · grupo", Preview: ExemploRadioGrupo, code: codeExemploRadioGrupo },
  { title: "CampoRadio · erro e descrição", Preview: ExemploRadioErro, code: codeExemploRadioErro },
  { title: "CampoArquivo · arquivo único · accept", Preview: ExemploArquivoSimples, code: codeExemploArquivoSimples },
  { title: "CampoArquivo · múltiplos arquivos", Preview: ExemploArquivoMultiplo, code: codeExemploArquivoMultiplo },
  { title: "CampoArquivo · mensagem de erro", Preview: ExemploArquivoErro, code: codeExemploArquivoErro },
  { title: "CampoArquivo · desabilitado", Preview: ExemploArquivoDesabilitado, code: codeExemploArquivoDesabilitado },
  { title: "CampoRange · mínimo · meio · máximo", Preview: ExemploRangePadrao, code: codeExemploRangePadrao },
  { title: "CampoRange · desabilitado", Preview: ExemploRangeDesabilitado, code: codeExemploRangeDesabilitado },
  { title: "CampoRange · controlado · valor em tempo real", Preview: ExemploRangeControlado, code: codeExemploRangeControlado },
  { title: "CampoSelect · controlado · ícone", Preview: ExemploSelectControlado, code: codeExemploSelectControlado },
  { title: "CampoTextarea · controlado · contador", Preview: ExemploTextareaControlado, code: codeExemploTextareaControlado },
  { title: "CampoCheckbox · controlado", Preview: ExemploCheckboxControlado, code: codeExemploCheckboxControlado },
  { title: "CampoRadio · grupo controlado", Preview: ExemploRadioControlado, code: codeExemploRadioControlado }
] };
page.description = 'Campo e controles específicos: input, select, textarea, checkbox, radio, arquivo e range, com atributos nativos e ref.';
export default page;