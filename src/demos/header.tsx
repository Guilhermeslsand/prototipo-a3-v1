import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Header } from '../components/layout/Header/Header';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example1() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima"}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example2() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",descricao:"Viajante"}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example3() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",imagem:portrait}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example4() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",descricao:"Viajante",imagem:portrait}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example5() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example6() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima"}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example7() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",descricao:"Viajante"}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example8() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",imagem:portrait}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example9() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",descricao:"Viajante",imagem:portrait}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example10() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example11() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima"}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example12() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",descricao:"Viajante"}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example13() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",imagem:portrait}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example14() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",descricao:"Viajante",imagem:portrait}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example15() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example16() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima"}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example17() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",descricao:"Viajante"}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example18() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",imagem:portrait}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example19() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <Header titulo="Planejamento" subtitulo="Organize sua viagem" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:"Ana Lima",descricao:"Viajante",imagem:portrait}} />
      <RotaAtual />
    </MemoryRouter>
  );
}

const page: CatalogPage = { ...{"id": "header", "name": "Header", "category": "Layout e navegação", "description": "Cabeçalho com alternador lateral, subtítulo e perfil.", "componentPath": "src/components/layout/Header/Header.tsx", "note": "O contrato aceita perfil.descricao, mas o JSX original não renderiza essa propriedade. Os exemplos preservam esse comportamento."}, demos: [
{ title: "Expandido · sem subtítulo · perfil ausente", Preview: Example0, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · sem subtítulo · perfil nome", Preview: Example1, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\"}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · sem subtítulo · perfil descrição", Preview: Example2, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",descricao:\"Viajante\"}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · sem subtítulo · perfil imagem", Preview: Example3, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { portrait } from '../demos/data';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",imagem:portrait}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · sem subtítulo · perfil imagem e descrição", Preview: Example4, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { portrait } from '../demos/data';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",descricao:\"Viajante\",imagem:portrait}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · com subtítulo · perfil ausente", Preview: Example5, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · com subtítulo · perfil nome", Preview: Example6, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\"}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · com subtítulo · perfil descrição", Preview: Example7, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",descricao:\"Viajante\"}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · com subtítulo · perfil imagem", Preview: Example8, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { portrait } from '../demos/data';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",imagem:portrait}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · com subtítulo · perfil imagem e descrição", Preview: Example9, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { portrait } from '../demos/data';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",descricao:\"Viajante\",imagem:portrait}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · sem subtítulo · perfil ausente", Preview: Example10, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · sem subtítulo · perfil nome", Preview: Example11, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\"}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · sem subtítulo · perfil descrição", Preview: Example12, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",descricao:\"Viajante\"}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · sem subtítulo · perfil imagem", Preview: Example13, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { portrait } from '../demos/data';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",imagem:portrait}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · sem subtítulo · perfil imagem e descrição", Preview: Example14, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { portrait } from '../demos/data';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",descricao:\"Viajante\",imagem:portrait}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · com subtítulo · perfil ausente", Preview: Example15, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · com subtítulo · perfil nome", Preview: Example16, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\"}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · com subtítulo · perfil descrição", Preview: Example17, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",descricao:\"Viajante\"}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · com subtítulo · perfil imagem", Preview: Example18, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { portrait } from '../demos/data';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",imagem:portrait}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · com subtítulo · perfil imagem e descrição", Preview: Example19, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { portrait } from '../demos/data';\nimport { Header } from '../components/layout/Header/Header';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <Header titulo=\"Planejamento\" subtitulo=\"Organize sua viagem\" barraLateralRecolhida={recolhida} aoAlternarBarraLateral={() => setRecolhida(v => !v)} perfil={{nome:\"Ana Lima\",descricao:\"Viajante\",imagem:portrait}} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" }
] };
export default page;