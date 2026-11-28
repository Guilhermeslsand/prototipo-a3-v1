import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { EstadoVazio } from '../components/EstadoVazio/EstadoVazio';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <><EstadoVazio titulo="Nenhum destino" /></>
  );
}

function Example1() {
  const [msg, setMsg] = useState("");
  return (
    <><EstadoVazio titulo="Nenhum destino" acao={<Button onClick={() => setMsg("Filtros limpos")}>Limpar filtros</Button>} />{msg && <p role="status">{msg}</p>}</>
  );
}

function Example2() {
  return (
    <><EstadoVazio titulo="Nenhum destino" icone={<Search />} /></>
  );
}

function Example3() {
  const [msg, setMsg] = useState("");
  return (
    <><EstadoVazio titulo="Nenhum destino" icone={<Search />} acao={<Button onClick={() => setMsg("Filtros limpos")}>Limpar filtros</Button>} />{msg && <p role="status">{msg}</p>}</>
  );
}

function Example4() {
  return (
    <><EstadoVazio titulo="Nenhum destino" descricao="Altere os filtros para encontrar opções." /></>
  );
}

function Example5() {
  const [msg, setMsg] = useState("");
  return (
    <><EstadoVazio titulo="Nenhum destino" descricao="Altere os filtros para encontrar opções." acao={<Button onClick={() => setMsg("Filtros limpos")}>Limpar filtros</Button>} />{msg && <p role="status">{msg}</p>}</>
  );
}

function Example6() {
  return (
    <><EstadoVazio titulo="Nenhum destino" descricao="Altere os filtros para encontrar opções." icone={<Search />} /></>
  );
}

function Example7() {
  const [msg, setMsg] = useState("");
  return (
    <><EstadoVazio titulo="Nenhum destino" descricao="Altere os filtros para encontrar opções." icone={<Search />} acao={<Button onClick={() => setMsg("Filtros limpos")}>Limpar filtros</Button>} />{msg && <p role="status">{msg}</p>}</>
  );
}

const page: CatalogPage = { ...{"id": "estado-vazio", "name": "EstadoVazio", "category": "Ações e feedback", "description": "Estado sem resultados com descrição, ícone e ação opcional.", "componentPath": "src/components/EstadoVazio/EstadoVazio.tsx"}, demos: [
{ title: "Descrição 0 · ícone 0 · ação 0", Preview: Example0, code: "import { EstadoVazio } from '../components/EstadoVazio/EstadoVazio';\n\nexport default function ExemploPage() {\n  return (\n    <><EstadoVazio titulo=\"Nenhum destino\" /></>\n  );\n}\n" },
{ title: "Descrição 0 · ícone 0 · ação 1", Preview: Example1, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { EstadoVazio } from '../components/EstadoVazio/EstadoVazio';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><EstadoVazio titulo=\"Nenhum destino\" acao={<Button onClick={() => setMsg(\"Filtros limpos\")}>Limpar filtros</Button>} />{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "Descrição 0 · ícone 1 · ação 0", Preview: Example2, code: "import { Search } from 'lucide-react';\nimport { EstadoVazio } from '../components/EstadoVazio/EstadoVazio';\n\nexport default function ExemploPage() {\n  return (\n    <><EstadoVazio titulo=\"Nenhum destino\" icone={<Search />} /></>\n  );\n}\n" },
{ title: "Descrição 0 · ícone 1 · ação 1", Preview: Example3, code: "import { useState } from 'react';\nimport { Search } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\nimport { EstadoVazio } from '../components/EstadoVazio/EstadoVazio';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><EstadoVazio titulo=\"Nenhum destino\" icone={<Search />} acao={<Button onClick={() => setMsg(\"Filtros limpos\")}>Limpar filtros</Button>} />{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "Descrição 1 · ícone 0 · ação 0", Preview: Example4, code: "import { EstadoVazio } from '../components/EstadoVazio/EstadoVazio';\n\nexport default function ExemploPage() {\n  return (\n    <><EstadoVazio titulo=\"Nenhum destino\" descricao=\"Altere os filtros para encontrar opções.\" /></>\n  );\n}\n" },
{ title: "Descrição 1 · ícone 0 · ação 1", Preview: Example5, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { EstadoVazio } from '../components/EstadoVazio/EstadoVazio';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><EstadoVazio titulo=\"Nenhum destino\" descricao=\"Altere os filtros para encontrar opções.\" acao={<Button onClick={() => setMsg(\"Filtros limpos\")}>Limpar filtros</Button>} />{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "Descrição 1 · ícone 1 · ação 0", Preview: Example6, code: "import { Search } from 'lucide-react';\nimport { EstadoVazio } from '../components/EstadoVazio/EstadoVazio';\n\nexport default function ExemploPage() {\n  return (\n    <><EstadoVazio titulo=\"Nenhum destino\" descricao=\"Altere os filtros para encontrar opções.\" icone={<Search />} /></>\n  );\n}\n" },
{ title: "Descrição 1 · ícone 1 · ação 1", Preview: Example7, code: "import { useState } from 'react';\nimport { Search } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\nimport { EstadoVazio } from '../components/EstadoVazio/EstadoVazio';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><EstadoVazio titulo=\"Nenhum destino\" descricao=\"Altere os filtros para encontrar opções.\" icone={<Search />} acao={<Button onClick={() => setMsg(\"Filtros limpos\")}>Limpar filtros</Button>} />{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" }
] };
export default page;