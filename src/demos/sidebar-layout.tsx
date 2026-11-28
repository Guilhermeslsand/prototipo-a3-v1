import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { SideBar } from '../components/layout/Sidebar/Sidebar';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example1() {
  const [recolhida, setRecolhida] = useState(false);
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} aoNavegar={() => setMsg("Navegação acionada")} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role="status">{msg}</p>}</>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example2() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} versao="v1.0.0" /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example3() {
  const [recolhida, setRecolhida] = useState(false);
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} versao="v1.0.0" aoNavegar={() => setMsg("Navegação acionada")} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role="status">{msg}</p>}</>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example4() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} imagemLogo={logoImage} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example5() {
  const [recolhida, setRecolhida] = useState(false);
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} imagemLogo={logoImage} aoNavegar={() => setMsg("Navegação acionada")} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role="status">{msg}</p>}</>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example6() {
  const [recolhida, setRecolhida] = useState(false);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} imagemLogo={logoImage} versao="v1.0.0" /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example7() {
  const [recolhida, setRecolhida] = useState(false);
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} imagemLogo={logoImage} versao="v1.0.0" aoNavegar={() => setMsg("Navegação acionada")} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role="status">{msg}</p>}</>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example8() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example9() {
  const [recolhida, setRecolhida] = useState(true);
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} aoNavegar={() => setMsg("Navegação acionada")} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role="status">{msg}</p>}</>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example10() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} versao="v1.0.0" /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example11() {
  const [recolhida, setRecolhida] = useState(true);
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} versao="v1.0.0" aoNavegar={() => setMsg("Navegação acionada")} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role="status">{msg}</p>}</>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example12() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} imagemLogo={logoImage} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example13() {
  const [recolhida, setRecolhida] = useState(true);
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} imagemLogo={logoImage} aoNavegar={() => setMsg("Navegação acionada")} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role="status">{msg}</p>}</>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example14() {
  const [recolhida, setRecolhida] = useState(true);
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} imagemLogo={logoImage} versao="v1.0.0" /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example15() {
  const [recolhida, setRecolhida] = useState(true);
  const [msg, setMsg] = useState("");
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <><div className="demo-modern-sidebar"><SideBar grupos={groups} caminhoAtual="/trip" recolhida={recolhida} imagemLogo={logoImage} versao="v1.0.0" aoNavegar={() => setMsg("Navegação acionada")} /></div><Button variante="contorno" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role="status">{msg}</p>}</>
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example16() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <SideBar grupos={[]} caminhoAtual="/demo" recolhida={false} />
      <RotaAtual />
    </MemoryRouter>
  );
}

const page: CatalogPage = { ...{"id": "sidebar-layout", "name": "SideBar (layout)", "category": "Layout e navegação", "description": "Barra lateral moderna com grupos, recolhimento, marca, versão e callback.", "componentPath": "src/components/layout/Sidebar/Sidebar.tsx"}, demos: [
{ title: "Recolhida 0 · imagem 0 · versão 0 · callback 0", Preview: Example0, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 0 · imagem 0 · versão 0 · callback 1", Preview: Example1, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} aoNavegar={() => setMsg(\"Navegação acionada\")} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role=\"status\">{msg}</p>}</>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 0 · imagem 0 · versão 1 · callback 0", Preview: Example2, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} versao=\"v1.0.0\" /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 0 · imagem 0 · versão 1 · callback 1", Preview: Example3, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} versao=\"v1.0.0\" aoNavegar={() => setMsg(\"Navegação acionada\")} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role=\"status\">{msg}</p>}</>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 0 · imagem 1 · versão 0 · callback 0", Preview: Example4, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { logoImage, groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} imagemLogo={logoImage} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 0 · imagem 1 · versão 0 · callback 1", Preview: Example5, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { logoImage, groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} imagemLogo={logoImage} aoNavegar={() => setMsg(\"Navegação acionada\")} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role=\"status\">{msg}</p>}</>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 0 · imagem 1 · versão 1 · callback 0", Preview: Example6, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { logoImage, groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} imagemLogo={logoImage} versao=\"v1.0.0\" /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 0 · imagem 1 · versão 1 · callback 1", Preview: Example7, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { logoImage, groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(false);\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} imagemLogo={logoImage} versao=\"v1.0.0\" aoNavegar={() => setMsg(\"Navegação acionada\")} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role=\"status\">{msg}</p>}</>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 1 · imagem 0 · versão 0 · callback 0", Preview: Example8, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 1 · imagem 0 · versão 0 · callback 1", Preview: Example9, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} aoNavegar={() => setMsg(\"Navegação acionada\")} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role=\"status\">{msg}</p>}</>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 1 · imagem 0 · versão 1 · callback 0", Preview: Example10, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} versao=\"v1.0.0\" /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 1 · imagem 0 · versão 1 · callback 1", Preview: Example11, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} versao=\"v1.0.0\" aoNavegar={() => setMsg(\"Navegação acionada\")} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role=\"status\">{msg}</p>}</>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 1 · imagem 1 · versão 0 · callback 0", Preview: Example12, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { logoImage, groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} imagemLogo={logoImage} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 1 · imagem 1 · versão 0 · callback 1", Preview: Example13, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { logoImage, groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} imagemLogo={logoImage} aoNavegar={() => setMsg(\"Navegação acionada\")} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role=\"status\">{msg}</p>}</>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 1 · imagem 1 · versão 1 · callback 0", Preview: Example14, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { logoImage, groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} imagemLogo={logoImage} versao=\"v1.0.0\" /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button></>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhida 1 · imagem 1 · versão 1 · callback 1", Preview: Example15, code: "import { useState } from 'react';\nimport { MemoryRouter, useLocation } from 'react-router-dom';\nimport { Button } from '../components/Button/Button';\nimport { logoImage, groups } from '../demos/data';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  const [recolhida, setRecolhida] = useState(true);\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <><div className=\"demo-modern-sidebar\"><SideBar grupos={groups} caminhoAtual=\"/trip\" recolhida={recolhida} imagemLogo={logoImage} versao=\"v1.0.0\" aoNavegar={() => setMsg(\"Navegação acionada\")} /></div><Button variante=\"contorno\" onClick={() => setRecolhida(v => !v)}>Alternar</Button>{msg && <p role=\"status\">{msg}</p>}</>\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Sem grupos", Preview: Example16, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { SideBar } from '../components/layout/Sidebar/Sidebar';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <SideBar grupos={[]} caminhoAtual=\"/demo\" recolhida={false} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" }
] };
export default page;