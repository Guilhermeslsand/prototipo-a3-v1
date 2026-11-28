import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Badge } from '../components/Badge/Badge';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <Badge />
  );
}

function Example1() {
  return (
    <span className="badge badge-success">Adicionado</span>
  );
}

const page: CatalogPage = { ...{"id": "badge", "name": "Badge", "category": "Ações e feedback", "description": "Componente legado de etiqueta; estilo adicional de sucesso.", "componentPath": "src/components/Badge/Badge.tsx", "note": "O TSX original não recebe props. A variação badge-success é exclusivamente CSS; o exemplo usa HTML/JSX, sem inventar uma API."}, demos: [
{ title: "Componente original", Preview: Example0, code: "import { Badge } from '../components/Badge/Badge';\n\nexport default function ExemploPage() {\n  return (\n    <Badge />\n  );\n}\n" },
{ title: "CSS · sucesso", Preview: Example1, code: "import '../components/Badge/Badge.css';\n\n\nexport default function ExemploPage() {\n  return (\n    <span className=\"badge badge-success\">Adicionado</span>\n  );\n}\n" }
] };
export default page;