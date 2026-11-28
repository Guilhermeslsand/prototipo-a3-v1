import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { PageActions } from '../components/PageActions/PageActions';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PageActions />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example1() {
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PageActions><Button variante="secundario" onClick={() => setMsg("Rascunho salvo")}>Salvar</Button>{msg && <span role="status">{msg}</span>}</PageActions>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example2() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PageActions next="/preferences" />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example3() {
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PageActions next="/preferences"><Button variante="secundario" onClick={() => setMsg("Rascunho salvo")}>Salvar</Button>{msg && <span role="status">{msg}</span>}</PageActions>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example4() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PageActions back="/trip" />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example5() {
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PageActions back="/trip"><Button variante="secundario" onClick={() => setMsg("Rascunho salvo")}>Salvar</Button>{msg && <span role="status">{msg}</span>}</PageActions>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example6() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PageActions back="/trip" next="/preferences" />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example7() {
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PageActions back="/trip" next="/preferences"><Button variante="secundario" onClick={() => setMsg("Rascunho salvo")}>Salvar</Button>{msg && <span role="status">{msg}</span>}</PageActions>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example8() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PageActions back="/trip" next="/destinations" label="Ver sugestões" />
      <RotaAtual />
    </MemoryRouter>
  );
}

const page: CatalogPage = { ...{"id": "page-actions", "name": "PageActions", "category": "Layout e navegação", "description": "Ações de navegação entre páginas e conteúdo complementar.", "componentPath": "src/components/PageActions/PageActions.tsx"}, demos: [
{ title: "Voltar 0 · avançar 0 · ação extra 0", Preview: Example0, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { PageActions } from '../components/PageActions/PageActions';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PageActions />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Voltar 0 · avançar 0 · ação extra 1", Preview: Example1, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { PageActions } from '../components/PageActions/PageActions';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PageActions><Button variante=\"secundario\" onClick={() => setMsg(\"Rascunho salvo\")}>Salvar</Button>{msg && <span role=\"status\">{msg}</span>}</PageActions>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Voltar 0 · avançar 1 · ação extra 0", Preview: Example2, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { PageActions } from '../components/PageActions/PageActions';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PageActions next=\"/preferences\" />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Voltar 0 · avançar 1 · ação extra 1", Preview: Example3, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { PageActions } from '../components/PageActions/PageActions';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PageActions next=\"/preferences\"><Button variante=\"secundario\" onClick={() => setMsg(\"Rascunho salvo\")}>Salvar</Button>{msg && <span role=\"status\">{msg}</span>}</PageActions>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Voltar 1 · avançar 0 · ação extra 0", Preview: Example4, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { PageActions } from '../components/PageActions/PageActions';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PageActions back=\"/trip\" />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Voltar 1 · avançar 0 · ação extra 1", Preview: Example5, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { PageActions } from '../components/PageActions/PageActions';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PageActions back=\"/trip\"><Button variante=\"secundario\" onClick={() => setMsg(\"Rascunho salvo\")}>Salvar</Button>{msg && <span role=\"status\">{msg}</span>}</PageActions>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Voltar 1 · avançar 1 · ação extra 0", Preview: Example6, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { PageActions } from '../components/PageActions/PageActions';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PageActions back=\"/trip\" next=\"/preferences\" />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Voltar 1 · avançar 1 · ação extra 1", Preview: Example7, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { PageActions } from '../components/PageActions/PageActions';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PageActions back=\"/trip\" next=\"/preferences\"><Button variante=\"secundario\" onClick={() => setMsg(\"Rascunho salvo\")}>Salvar</Button>{msg && <span role=\"status\">{msg}</span>}</PageActions>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Rótulo personalizado", Preview: Example8, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { PageActions } from '../components/PageActions/PageActions';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PageActions back=\"/trip\" next=\"/destinations\" label=\"Ver sugestões\" />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" }
] };
export default page;