import FormularioModalRodape from '../pages/FormularioModalRodape';
import codeFormularioModalRodape from '../pages/FormularioModalRodape.tsx?raw';
import FormularioModalInterno from '../pages/FormularioModalInterno';
import codeFormularioModalInterno from '../pages/FormularioModalInterno.tsx?raw';
import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Modal } from '../components/Modal/Modal';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  const [aberto, setAberto] = useState(false);
  return (
    <><Button onClick={() => setAberto(true)}>Abrir modal</Button><p>Estado: {aberto ? "aberto" : "fechado"}</p><Modal aberto={aberto} titulo="Confirmar reserva" aoFechar={() => setAberto(false)}>Confira os dados antes de continuar.</Modal></>
  );
}

function Example1() {
  const [aberto, setAberto] = useState(false);
  const [msg, setMsg] = useState("");
  return (
    <><Button onClick={() => setAberto(true)}>Abrir modal</Button><p>Estado: {aberto ? "aberto" : "fechado"}</p><Modal aberto={aberto} titulo="Confirmar reserva" aoFechar={() => setAberto(false)} rodape={<><Button variante="contorno" onClick={() => setAberto(false)}>Cancelar</Button><Button onClick={() => {setMsg("Confirmado"); setAberto(false);}}>Confirmar</Button></>}>Confira os dados antes de continuar.</Modal>{msg && <p role="status">{msg}</p>}</>
  );
}

const page: CatalogPage = { ...{"id": "modal", "name": "Modal", "category": "Ações e feedback", "description": "Diálogo nativo controlado, com fechamento e rodapé opcional.", "componentPath": "src/components/Modal/Modal.tsx"}, demos: [
{ title: "Abrir e fechar · sem rodapé", Preview: Example0, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Modal } from '../components/Modal/Modal';\n\nexport default function ExemploPage() {\n  const [aberto, setAberto] = useState(false);\n  return (\n    <><Button onClick={() => setAberto(true)}>Abrir modal</Button><p>Estado: {aberto ? \"aberto\" : \"fechado\"}</p><Modal aberto={aberto} titulo=\"Confirmar reserva\" aoFechar={() => setAberto(false)}>Confira os dados antes de continuar.</Modal></>\n  );\n}\n" },
{ title: "Abrir e fechar · com rodapé", Preview: Example1, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Modal } from '../components/Modal/Modal';\n\nexport default function ExemploPage() {\n  const [aberto, setAberto] = useState(false);\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Button onClick={() => setAberto(true)}>Abrir modal</Button><p>Estado: {aberto ? \"aberto\" : \"fechado\"}</p><Modal aberto={aberto} titulo=\"Confirmar reserva\" aoFechar={() => setAberto(false)} rodape={<><Button variante=\"contorno\" onClick={() => setAberto(false)}>Cancelar</Button><Button onClick={() => {setMsg(\"Confirmado\"); setAberto(false);}}>Confirmar</Button></>}>Confira os dados antes de continuar.</Modal>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" }
,
  { title: "Modal · formulário com botão submit no rodapé externo", Preview: FormularioModalRodape, code: codeFormularioModalRodape },
  { title: "Modal · ações dentro do formulário", Preview: FormularioModalInterno, code: codeFormularioModalInterno }
] };
page.description = 'Diálogo nativo controlado, com fechamento, rodapé opcional e formulários compostos.';
export default page;