import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Steps } from '../components/Steps/Steps';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <Steps etapas={[{id:"1",titulo:"Dados"},{id:"2",titulo:"Preferências"},{id:"3",titulo:"Destinos"}]} etapaAtualId={"1"} rotulo="Planejamento" />
  );
}

function Example1() {
  const [atual, setAtual] = useState("1");
  return (
    <Steps etapas={[{id:"1",titulo:"Dados"},{id:"2",titulo:"Preferências"},{id:"3",titulo:"Destinos"}]} etapaAtualId={atual} rotulo="Planejamento" aoSelecionarEtapa={setAtual} />
  );
}

function Example2() {
  return (
    <Steps etapas={[{id:"1",titulo:"Dados",descricao:"Informações"},{id:"2",titulo:"Preferências",descricao:"Personalização"},{id:"3",titulo:"Destinos",descricao:"Escolha"}]} etapaAtualId={"1"} rotulo="Planejamento" />
  );
}

function Example3() {
  const [atual, setAtual] = useState("1");
  return (
    <Steps etapas={[{id:"1",titulo:"Dados",descricao:"Informações"},{id:"2",titulo:"Preferências",descricao:"Personalização"},{id:"3",titulo:"Destinos",descricao:"Escolha"}]} etapaAtualId={atual} rotulo="Planejamento" aoSelecionarEtapa={setAtual} />
  );
}

function Example4() {
  return (
    <Steps etapas={[{id:"1",titulo:"Dados"},{id:"2",titulo:"Preferências"},{id:"3",titulo:"Destinos"}]} etapaAtualId={"2"} rotulo="Planejamento" />
  );
}

function Example5() {
  const [atual, setAtual] = useState("2");
  return (
    <Steps etapas={[{id:"1",titulo:"Dados"},{id:"2",titulo:"Preferências"},{id:"3",titulo:"Destinos"}]} etapaAtualId={atual} rotulo="Planejamento" aoSelecionarEtapa={setAtual} />
  );
}

function Example6() {
  return (
    <Steps etapas={[{id:"1",titulo:"Dados",descricao:"Informações"},{id:"2",titulo:"Preferências",descricao:"Personalização"},{id:"3",titulo:"Destinos",descricao:"Escolha"}]} etapaAtualId={"2"} rotulo="Planejamento" />
  );
}

function Example7() {
  const [atual, setAtual] = useState("2");
  return (
    <Steps etapas={[{id:"1",titulo:"Dados",descricao:"Informações"},{id:"2",titulo:"Preferências",descricao:"Personalização"},{id:"3",titulo:"Destinos",descricao:"Escolha"}]} etapaAtualId={atual} rotulo="Planejamento" aoSelecionarEtapa={setAtual} />
  );
}

function Example8() {
  return (
    <Steps etapas={[{id:"1",titulo:"Dados"},{id:"2",titulo:"Preferências"},{id:"3",titulo:"Destinos"}]} etapaAtualId={"3"} rotulo="Planejamento" />
  );
}

function Example9() {
  const [atual, setAtual] = useState("3");
  return (
    <Steps etapas={[{id:"1",titulo:"Dados"},{id:"2",titulo:"Preferências"},{id:"3",titulo:"Destinos"}]} etapaAtualId={atual} rotulo="Planejamento" aoSelecionarEtapa={setAtual} />
  );
}

function Example10() {
  return (
    <Steps etapas={[{id:"1",titulo:"Dados",descricao:"Informações"},{id:"2",titulo:"Preferências",descricao:"Personalização"},{id:"3",titulo:"Destinos",descricao:"Escolha"}]} etapaAtualId={"3"} rotulo="Planejamento" />
  );
}

function Example11() {
  const [atual, setAtual] = useState("3");
  return (
    <Steps etapas={[{id:"1",titulo:"Dados",descricao:"Informações"},{id:"2",titulo:"Preferências",descricao:"Personalização"},{id:"3",titulo:"Destinos",descricao:"Escolha"}]} etapaAtualId={atual} rotulo="Planejamento" aoSelecionarEtapa={setAtual} />
  );
}

function Example12() {
  return (
    <Steps etapas={[{id:"1",titulo:"Dados"},{id:"2",titulo:"Preferências"},{id:"3",titulo:"Destinos"}]} etapaAtualId={"inexistente"} rotulo="Planejamento" />
  );
}

function Example13() {
  const [atual, setAtual] = useState("inexistente");
  return (
    <Steps etapas={[{id:"1",titulo:"Dados"},{id:"2",titulo:"Preferências"},{id:"3",titulo:"Destinos"}]} etapaAtualId={atual} rotulo="Planejamento" aoSelecionarEtapa={setAtual} />
  );
}

function Example14() {
  return (
    <Steps etapas={[{id:"1",titulo:"Dados",descricao:"Informações"},{id:"2",titulo:"Preferências",descricao:"Personalização"},{id:"3",titulo:"Destinos",descricao:"Escolha"}]} etapaAtualId={"inexistente"} rotulo="Planejamento" />
  );
}

function Example15() {
  const [atual, setAtual] = useState("inexistente");
  return (
    <Steps etapas={[{id:"1",titulo:"Dados",descricao:"Informações"},{id:"2",titulo:"Preferências",descricao:"Personalização"},{id:"3",titulo:"Destinos",descricao:"Escolha"}]} etapaAtualId={atual} rotulo="Planejamento" aoSelecionarEtapa={setAtual} />
  );
}

function Example16() {
  return (
    <Steps etapas={[]} etapaAtualId="1" />
  );
}

const page: CatalogPage = { ...{"id": "steps", "name": "Steps", "category": "Layout e navegação", "description": "Indicador de etapas concluídas, atuais e pendentes, com navegação opcional.", "componentPath": "src/components/Steps/Steps.tsx"}, demos: [
{ title: "Atual 1 · descrição 0 · clicável 0", Preview: Example0, code: "import { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\"},{id:\"2\",titulo:\"Preferências\"},{id:\"3\",titulo:\"Destinos\"}]} etapaAtualId={\"1\"} rotulo=\"Planejamento\" />\n  );\n}\n" },
{ title: "Atual 1 · descrição 0 · clicável 1", Preview: Example1, code: "import { useState } from 'react';\nimport { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  const [atual, setAtual] = useState(\"1\");\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\"},{id:\"2\",titulo:\"Preferências\"},{id:\"3\",titulo:\"Destinos\"}]} etapaAtualId={atual} rotulo=\"Planejamento\" aoSelecionarEtapa={setAtual} />\n  );\n}\n" },
{ title: "Atual 1 · descrição 1 · clicável 0", Preview: Example2, code: "import { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\",descricao:\"Informações\"},{id:\"2\",titulo:\"Preferências\",descricao:\"Personalização\"},{id:\"3\",titulo:\"Destinos\",descricao:\"Escolha\"}]} etapaAtualId={\"1\"} rotulo=\"Planejamento\" />\n  );\n}\n" },
{ title: "Atual 1 · descrição 1 · clicável 1", Preview: Example3, code: "import { useState } from 'react';\nimport { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  const [atual, setAtual] = useState(\"1\");\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\",descricao:\"Informações\"},{id:\"2\",titulo:\"Preferências\",descricao:\"Personalização\"},{id:\"3\",titulo:\"Destinos\",descricao:\"Escolha\"}]} etapaAtualId={atual} rotulo=\"Planejamento\" aoSelecionarEtapa={setAtual} />\n  );\n}\n" },
{ title: "Atual 2 · descrição 0 · clicável 0", Preview: Example4, code: "import { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\"},{id:\"2\",titulo:\"Preferências\"},{id:\"3\",titulo:\"Destinos\"}]} etapaAtualId={\"2\"} rotulo=\"Planejamento\" />\n  );\n}\n" },
{ title: "Atual 2 · descrição 0 · clicável 1", Preview: Example5, code: "import { useState } from 'react';\nimport { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  const [atual, setAtual] = useState(\"2\");\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\"},{id:\"2\",titulo:\"Preferências\"},{id:\"3\",titulo:\"Destinos\"}]} etapaAtualId={atual} rotulo=\"Planejamento\" aoSelecionarEtapa={setAtual} />\n  );\n}\n" },
{ title: "Atual 2 · descrição 1 · clicável 0", Preview: Example6, code: "import { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\",descricao:\"Informações\"},{id:\"2\",titulo:\"Preferências\",descricao:\"Personalização\"},{id:\"3\",titulo:\"Destinos\",descricao:\"Escolha\"}]} etapaAtualId={\"2\"} rotulo=\"Planejamento\" />\n  );\n}\n" },
{ title: "Atual 2 · descrição 1 · clicável 1", Preview: Example7, code: "import { useState } from 'react';\nimport { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  const [atual, setAtual] = useState(\"2\");\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\",descricao:\"Informações\"},{id:\"2\",titulo:\"Preferências\",descricao:\"Personalização\"},{id:\"3\",titulo:\"Destinos\",descricao:\"Escolha\"}]} etapaAtualId={atual} rotulo=\"Planejamento\" aoSelecionarEtapa={setAtual} />\n  );\n}\n" },
{ title: "Atual 3 · descrição 0 · clicável 0", Preview: Example8, code: "import { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\"},{id:\"2\",titulo:\"Preferências\"},{id:\"3\",titulo:\"Destinos\"}]} etapaAtualId={\"3\"} rotulo=\"Planejamento\" />\n  );\n}\n" },
{ title: "Atual 3 · descrição 0 · clicável 1", Preview: Example9, code: "import { useState } from 'react';\nimport { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  const [atual, setAtual] = useState(\"3\");\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\"},{id:\"2\",titulo:\"Preferências\"},{id:\"3\",titulo:\"Destinos\"}]} etapaAtualId={atual} rotulo=\"Planejamento\" aoSelecionarEtapa={setAtual} />\n  );\n}\n" },
{ title: "Atual 3 · descrição 1 · clicável 0", Preview: Example10, code: "import { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\",descricao:\"Informações\"},{id:\"2\",titulo:\"Preferências\",descricao:\"Personalização\"},{id:\"3\",titulo:\"Destinos\",descricao:\"Escolha\"}]} etapaAtualId={\"3\"} rotulo=\"Planejamento\" />\n  );\n}\n" },
{ title: "Atual 3 · descrição 1 · clicável 1", Preview: Example11, code: "import { useState } from 'react';\nimport { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  const [atual, setAtual] = useState(\"3\");\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\",descricao:\"Informações\"},{id:\"2\",titulo:\"Preferências\",descricao:\"Personalização\"},{id:\"3\",titulo:\"Destinos\",descricao:\"Escolha\"}]} etapaAtualId={atual} rotulo=\"Planejamento\" aoSelecionarEtapa={setAtual} />\n  );\n}\n" },
{ title: "Atual inexistente · descrição 0 · clicável 0", Preview: Example12, code: "import { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\"},{id:\"2\",titulo:\"Preferências\"},{id:\"3\",titulo:\"Destinos\"}]} etapaAtualId={\"inexistente\"} rotulo=\"Planejamento\" />\n  );\n}\n" },
{ title: "Atual inexistente · descrição 0 · clicável 1", Preview: Example13, code: "import { useState } from 'react';\nimport { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  const [atual, setAtual] = useState(\"inexistente\");\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\"},{id:\"2\",titulo:\"Preferências\"},{id:\"3\",titulo:\"Destinos\"}]} etapaAtualId={atual} rotulo=\"Planejamento\" aoSelecionarEtapa={setAtual} />\n  );\n}\n" },
{ title: "Atual inexistente · descrição 1 · clicável 0", Preview: Example14, code: "import { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\",descricao:\"Informações\"},{id:\"2\",titulo:\"Preferências\",descricao:\"Personalização\"},{id:\"3\",titulo:\"Destinos\",descricao:\"Escolha\"}]} etapaAtualId={\"inexistente\"} rotulo=\"Planejamento\" />\n  );\n}\n" },
{ title: "Atual inexistente · descrição 1 · clicável 1", Preview: Example15, code: "import { useState } from 'react';\nimport { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  const [atual, setAtual] = useState(\"inexistente\");\n  return (\n    <Steps etapas={[{id:\"1\",titulo:\"Dados\",descricao:\"Informações\"},{id:\"2\",titulo:\"Preferências\",descricao:\"Personalização\"},{id:\"3\",titulo:\"Destinos\",descricao:\"Escolha\"}]} etapaAtualId={atual} rotulo=\"Planejamento\" aoSelecionarEtapa={setAtual} />\n  );\n}\n" },
{ title: "Lista vazia", Preview: Example16, code: "import { Steps } from '../components/Steps/Steps';\n\nexport default function ExemploPage() {\n  return (\n    <Steps etapas={[]} etapaAtualId=\"1\" />\n  );\n}\n" }
] };
export default page;