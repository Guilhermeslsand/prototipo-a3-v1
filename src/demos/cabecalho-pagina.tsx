import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { CabecalhoPagina } from '../components/CabecalhoPagina/CabecalhoPagina';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <><CabecalhoPagina titulo="Minhas viagens" /></>
  );
}

function Example1() {
  const [msg, setMsg] = useState("");
  return (
    <><CabecalhoPagina titulo="Minhas viagens" acoes={<Button onClick={() => setMsg("Nova viagem")}>Nova viagem</Button>} />{msg && <p role="status">{msg}</p>}</>
  );
}

function Example2() {
  return (
    <><CabecalhoPagina titulo="Minhas viagens" icone={<MapPin />} /></>
  );
}

function Example3() {
  const [msg, setMsg] = useState("");
  return (
    <><CabecalhoPagina titulo="Minhas viagens" icone={<MapPin />} acoes={<Button onClick={() => setMsg("Nova viagem")}>Nova viagem</Button>} />{msg && <p role="status">{msg}</p>}</>
  );
}

function Example4() {
  return (
    <><CabecalhoPagina titulo="Minhas viagens" descricao="Gerencie seus destinos." /></>
  );
}

function Example5() {
  const [msg, setMsg] = useState("");
  return (
    <><CabecalhoPagina titulo="Minhas viagens" descricao="Gerencie seus destinos." acoes={<Button onClick={() => setMsg("Nova viagem")}>Nova viagem</Button>} />{msg && <p role="status">{msg}</p>}</>
  );
}

function Example6() {
  return (
    <><CabecalhoPagina titulo="Minhas viagens" descricao="Gerencie seus destinos." icone={<MapPin />} /></>
  );
}

function Example7() {
  const [msg, setMsg] = useState("");
  return (
    <><CabecalhoPagina titulo="Minhas viagens" descricao="Gerencie seus destinos." icone={<MapPin />} acoes={<Button onClick={() => setMsg("Nova viagem")}>Nova viagem</Button>} />{msg && <p role="status">{msg}</p>}</>
  );
}

const page: CatalogPage = { ...{"id": "cabecalho-pagina", "name": "CabecalhoPagina", "category": "Layout e navegação", "description": "Identificação da página com descrição, ícone e ações opcionais.", "componentPath": "src/components/CabecalhoPagina/CabecalhoPagina.tsx"}, demos: [
{ title: "Descrição 0 · ícone 0 · ações 0", Preview: Example0, code: "import { CabecalhoPagina } from '../components/CabecalhoPagina/CabecalhoPagina';\n\nexport default function ExemploPage() {\n  return (\n    <><CabecalhoPagina titulo=\"Minhas viagens\" /></>\n  );\n}\n" },
{ title: "Descrição 0 · ícone 0 · ações 1", Preview: Example1, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { CabecalhoPagina } from '../components/CabecalhoPagina/CabecalhoPagina';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><CabecalhoPagina titulo=\"Minhas viagens\" acoes={<Button onClick={() => setMsg(\"Nova viagem\")}>Nova viagem</Button>} />{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "Descrição 0 · ícone 1 · ações 0", Preview: Example2, code: "import { MapPin } from 'lucide-react';\nimport { CabecalhoPagina } from '../components/CabecalhoPagina/CabecalhoPagina';\n\nexport default function ExemploPage() {\n  return (\n    <><CabecalhoPagina titulo=\"Minhas viagens\" icone={<MapPin />} /></>\n  );\n}\n" },
{ title: "Descrição 0 · ícone 1 · ações 1", Preview: Example3, code: "import { useState } from 'react';\nimport { MapPin } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\nimport { CabecalhoPagina } from '../components/CabecalhoPagina/CabecalhoPagina';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><CabecalhoPagina titulo=\"Minhas viagens\" icone={<MapPin />} acoes={<Button onClick={() => setMsg(\"Nova viagem\")}>Nova viagem</Button>} />{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "Descrição 1 · ícone 0 · ações 0", Preview: Example4, code: "import { CabecalhoPagina } from '../components/CabecalhoPagina/CabecalhoPagina';\n\nexport default function ExemploPage() {\n  return (\n    <><CabecalhoPagina titulo=\"Minhas viagens\" descricao=\"Gerencie seus destinos.\" /></>\n  );\n}\n" },
{ title: "Descrição 1 · ícone 0 · ações 1", Preview: Example5, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { CabecalhoPagina } from '../components/CabecalhoPagina/CabecalhoPagina';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><CabecalhoPagina titulo=\"Minhas viagens\" descricao=\"Gerencie seus destinos.\" acoes={<Button onClick={() => setMsg(\"Nova viagem\")}>Nova viagem</Button>} />{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "Descrição 1 · ícone 1 · ações 0", Preview: Example6, code: "import { MapPin } from 'lucide-react';\nimport { CabecalhoPagina } from '../components/CabecalhoPagina/CabecalhoPagina';\n\nexport default function ExemploPage() {\n  return (\n    <><CabecalhoPagina titulo=\"Minhas viagens\" descricao=\"Gerencie seus destinos.\" icone={<MapPin />} /></>\n  );\n}\n" },
{ title: "Descrição 1 · ícone 1 · ações 1", Preview: Example7, code: "import { useState } from 'react';\nimport { MapPin } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\nimport { CabecalhoPagina } from '../components/CabecalhoPagina/CabecalhoPagina';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><CabecalhoPagina titulo=\"Minhas viagens\" descricao=\"Gerencie seus destinos.\" icone={<MapPin />} acoes={<Button onClick={() => setMsg(\"Nova viagem\")}>Nova viagem</Button>} />{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" }
] };
export default page;