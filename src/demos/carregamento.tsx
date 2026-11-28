import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Carregamento } from '../components/Carregamento/Carregamento';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <Carregamento tamanho="pequeno" orientacao="horizontal" />
  );
}

function Example1() {
  return (
    <Carregamento tamanho="pequeno" orientacao="horizontal" descricao="Aguarde a consulta." />
  );
}

function Example2() {
  return (
    <Carregamento tamanho="pequeno" orientacao="horizontal" centralizado />
  );
}

function Example3() {
  return (
    <Carregamento tamanho="pequeno" orientacao="horizontal" centralizado descricao="Aguarde a consulta." />
  );
}

function Example4() {
  return (
    <Carregamento tamanho="pequeno" orientacao="vertical" />
  );
}

function Example5() {
  return (
    <Carregamento tamanho="pequeno" orientacao="vertical" descricao="Aguarde a consulta." />
  );
}

function Example6() {
  return (
    <Carregamento tamanho="pequeno" orientacao="vertical" centralizado />
  );
}

function Example7() {
  return (
    <Carregamento tamanho="pequeno" orientacao="vertical" centralizado descricao="Aguarde a consulta." />
  );
}

function Example8() {
  return (
    <Carregamento tamanho="medio" orientacao="horizontal" />
  );
}

function Example9() {
  return (
    <Carregamento tamanho="medio" orientacao="horizontal" descricao="Aguarde a consulta." />
  );
}

function Example10() {
  return (
    <Carregamento tamanho="medio" orientacao="horizontal" centralizado />
  );
}

function Example11() {
  return (
    <Carregamento tamanho="medio" orientacao="horizontal" centralizado descricao="Aguarde a consulta." />
  );
}

function Example12() {
  return (
    <Carregamento tamanho="medio" orientacao="vertical" />
  );
}

function Example13() {
  return (
    <Carregamento tamanho="medio" orientacao="vertical" descricao="Aguarde a consulta." />
  );
}

function Example14() {
  return (
    <Carregamento tamanho="medio" orientacao="vertical" centralizado />
  );
}

function Example15() {
  return (
    <Carregamento tamanho="medio" orientacao="vertical" centralizado descricao="Aguarde a consulta." />
  );
}

function Example16() {
  return (
    <Carregamento tamanho="grande" orientacao="horizontal" />
  );
}

function Example17() {
  return (
    <Carregamento tamanho="grande" orientacao="horizontal" descricao="Aguarde a consulta." />
  );
}

function Example18() {
  return (
    <Carregamento tamanho="grande" orientacao="horizontal" centralizado />
  );
}

function Example19() {
  return (
    <Carregamento tamanho="grande" orientacao="horizontal" centralizado descricao="Aguarde a consulta." />
  );
}

function Example20() {
  return (
    <Carregamento tamanho="grande" orientacao="vertical" />
  );
}

function Example21() {
  return (
    <Carregamento tamanho="grande" orientacao="vertical" descricao="Aguarde a consulta." />
  );
}

function Example22() {
  return (
    <Carregamento tamanho="grande" orientacao="vertical" centralizado />
  );
}

function Example23() {
  return (
    <Carregamento tamanho="grande" orientacao="vertical" centralizado descricao="Aguarde a consulta." />
  );
}

function Example24() {
  return (
    <Carregamento mensagem="Buscando destinos..." descricao="Isso pode levar alguns segundos." />
  );
}

const page: CatalogPage = { ...{"id": "carregamento", "name": "Carregamento", "category": "Ações e feedback", "description": "Indicadores animados com tamanho, orientação, centralização e descrição.", "componentPath": "src/components/Carregamento/Carregamento.tsx"}, demos: [
{ title: "pequeno · horizontal · normal · sem descrição", Preview: Example0, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"pequeno\" orientacao=\"horizontal\" />\n  );\n}\n" },
{ title: "pequeno · horizontal · normal · com descrição", Preview: Example1, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"pequeno\" orientacao=\"horizontal\" descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "pequeno · horizontal · centralizado · sem descrição", Preview: Example2, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"pequeno\" orientacao=\"horizontal\" centralizado />\n  );\n}\n" },
{ title: "pequeno · horizontal · centralizado · com descrição", Preview: Example3, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"pequeno\" orientacao=\"horizontal\" centralizado descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "pequeno · vertical · normal · sem descrição", Preview: Example4, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"pequeno\" orientacao=\"vertical\" />\n  );\n}\n" },
{ title: "pequeno · vertical · normal · com descrição", Preview: Example5, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"pequeno\" orientacao=\"vertical\" descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "pequeno · vertical · centralizado · sem descrição", Preview: Example6, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"pequeno\" orientacao=\"vertical\" centralizado />\n  );\n}\n" },
{ title: "pequeno · vertical · centralizado · com descrição", Preview: Example7, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"pequeno\" orientacao=\"vertical\" centralizado descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "medio · horizontal · normal · sem descrição", Preview: Example8, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"medio\" orientacao=\"horizontal\" />\n  );\n}\n" },
{ title: "medio · horizontal · normal · com descrição", Preview: Example9, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"medio\" orientacao=\"horizontal\" descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "medio · horizontal · centralizado · sem descrição", Preview: Example10, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"medio\" orientacao=\"horizontal\" centralizado />\n  );\n}\n" },
{ title: "medio · horizontal · centralizado · com descrição", Preview: Example11, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"medio\" orientacao=\"horizontal\" centralizado descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "medio · vertical · normal · sem descrição", Preview: Example12, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"medio\" orientacao=\"vertical\" />\n  );\n}\n" },
{ title: "medio · vertical · normal · com descrição", Preview: Example13, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"medio\" orientacao=\"vertical\" descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "medio · vertical · centralizado · sem descrição", Preview: Example14, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"medio\" orientacao=\"vertical\" centralizado />\n  );\n}\n" },
{ title: "medio · vertical · centralizado · com descrição", Preview: Example15, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"medio\" orientacao=\"vertical\" centralizado descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "grande · horizontal · normal · sem descrição", Preview: Example16, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"grande\" orientacao=\"horizontal\" />\n  );\n}\n" },
{ title: "grande · horizontal · normal · com descrição", Preview: Example17, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"grande\" orientacao=\"horizontal\" descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "grande · horizontal · centralizado · sem descrição", Preview: Example18, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"grande\" orientacao=\"horizontal\" centralizado />\n  );\n}\n" },
{ title: "grande · horizontal · centralizado · com descrição", Preview: Example19, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"grande\" orientacao=\"horizontal\" centralizado descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "grande · vertical · normal · sem descrição", Preview: Example20, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"grande\" orientacao=\"vertical\" />\n  );\n}\n" },
{ title: "grande · vertical · normal · com descrição", Preview: Example21, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"grande\" orientacao=\"vertical\" descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "grande · vertical · centralizado · sem descrição", Preview: Example22, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"grande\" orientacao=\"vertical\" centralizado />\n  );\n}\n" },
{ title: "grande · vertical · centralizado · com descrição", Preview: Example23, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento tamanho=\"grande\" orientacao=\"vertical\" centralizado descricao=\"Aguarde a consulta.\" />\n  );\n}\n" },
{ title: "Mensagem personalizada", Preview: Example24, code: "import { Carregamento } from '../components/Carregamento/Carregamento';\n\nexport default function ExemploPage() {\n  return (\n    <Carregamento mensagem=\"Buscando destinos...\" descricao=\"Isso pode levar alguns segundos.\" />\n  );\n}\n" }
] };
export default page;