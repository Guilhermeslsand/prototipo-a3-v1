import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Table } from '../components/Table/Table';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [{id:1,cidade:"Gramado",pais:"Brasil",preco:"R$ 1.890"},{id:2,cidade:"Lima",pais:"Peru",preco:"R$ 2.100"}];
  return (
    <Table titulo="Destinos" registros={registros} obterChave={r => r.id} colunas={[{id:"cidade", titulo:"Cidade", renderizar:r=>r.cidade, alinhamento:"esquerda"},{id:"pais", titulo:"País", renderizar:r=>r.pais, alinhamento:"centro"},{id:"preco", titulo:"Preço", renderizar:r=>r.preco, alinhamento:"direita"}]} />
  );
}

function Example1() {
  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [];
  return (
    <Table titulo="Destinos" registros={registros} obterChave={r => r.id} colunas={[{id:"cidade", titulo:"Cidade", renderizar:r=>r.cidade, alinhamento:"esquerda"},{id:"pais", titulo:"País", renderizar:r=>r.pais, alinhamento:"centro"},{id:"preco", titulo:"Preço", renderizar:r=>r.preco, alinhamento:"direita"}]} mensagemVazia="Nenhuma viagem disponível." />
  );
}

function Example2() {
  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [{id:1,cidade:"Gramado",pais:"Brasil",preco:"R$ 1.890"},{id:2,cidade:"Lima",pais:"Peru",preco:"R$ 2.100"}];
  return (
    <Table titulo="Destinos" registros={registros} obterChave={r => r.id} colunas={[{id:"cidade", titulo:"Cidade", renderizar:r=>r.cidade, alinhamento:"esquerda"},{id:"pais", titulo:"País", renderizar:r=>r.pais, alinhamento:"centro"},{id:"preco", titulo:"Preço", renderizar:r=>r.preco, alinhamento:"direita"}]} compacta />
  );
}

function Example3() {
  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [];
  return (
    <Table titulo="Destinos" registros={registros} obterChave={r => r.id} colunas={[{id:"cidade", titulo:"Cidade", renderizar:r=>r.cidade, alinhamento:"esquerda"},{id:"pais", titulo:"País", renderizar:r=>r.pais, alinhamento:"centro"},{id:"preco", titulo:"Preço", renderizar:r=>r.preco, alinhamento:"direita"}]} compacta mensagemVazia="Nenhuma viagem disponível." />
  );
}

function Example4() {
  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [{id:1,cidade:"Gramado",pais:"Brasil",preco:"R$ 1.890"},{id:2,cidade:"Lima",pais:"Peru",preco:"R$ 2.100"}];
  return (
    <Table titulo="Destinos" registros={registros} obterChave={r => r.id} colunas={[{id:"cidade", titulo:"Cidade", renderizar:r=>r.cidade, alinhamento:"esquerda"},{id:"pais", titulo:"País", renderizar:r=>r.pais, alinhamento:"centro"},{id:"preco", titulo:"Preço", renderizar:r=>r.preco, alinhamento:"direita"}]} listrada />
  );
}

function Example5() {
  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [];
  return (
    <Table titulo="Destinos" registros={registros} obterChave={r => r.id} colunas={[{id:"cidade", titulo:"Cidade", renderizar:r=>r.cidade, alinhamento:"esquerda"},{id:"pais", titulo:"País", renderizar:r=>r.pais, alinhamento:"centro"},{id:"preco", titulo:"Preço", renderizar:r=>r.preco, alinhamento:"direita"}]} listrada mensagemVazia="Nenhuma viagem disponível." />
  );
}

function Example6() {
  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [{id:1,cidade:"Gramado",pais:"Brasil",preco:"R$ 1.890"},{id:2,cidade:"Lima",pais:"Peru",preco:"R$ 2.100"}];
  return (
    <Table titulo="Destinos" registros={registros} obterChave={r => r.id} colunas={[{id:"cidade", titulo:"Cidade", renderizar:r=>r.cidade, alinhamento:"esquerda"},{id:"pais", titulo:"País", renderizar:r=>r.pais, alinhamento:"centro"},{id:"preco", titulo:"Preço", renderizar:r=>r.preco, alinhamento:"direita"}]} listrada compacta />
  );
}

function Example7() {
  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [];
  return (
    <Table titulo="Destinos" registros={registros} obterChave={r => r.id} colunas={[{id:"cidade", titulo:"Cidade", renderizar:r=>r.cidade, alinhamento:"esquerda"},{id:"pais", titulo:"País", renderizar:r=>r.pais, alinhamento:"centro"},{id:"preco", titulo:"Preço", renderizar:r=>r.preco, alinhamento:"direita"}]} listrada compacta mensagemVazia="Nenhuma viagem disponível." />
  );
}

function Example8() {
  return (
    <Table titulo="Reservas" registros={[]} obterChave={(r: {id:number}) => r.id} colunas={[{id:"id",titulo:"ID",renderizar:r=>r.id}]} />
  );
}

const page: CatalogPage = { ...{"id": "table", "name": "Table", "category": "Dados e viagem", "description": "Tabela genérica com alinhamento, listras, densidade e estados vazios.", "componentPath": "src/components/Table/Table.tsx"}, demos: [
{ title: "Listrada 0 · compacta 0 · vazia 0", Preview: Example0, code: "import { Table } from '../components/Table/Table';\n\nexport default function ExemploPage() {\n  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [{id:1,cidade:\"Gramado\",pais:\"Brasil\",preco:\"R$ 1.890\"},{id:2,cidade:\"Lima\",pais:\"Peru\",preco:\"R$ 2.100\"}];\n  return (\n    <Table titulo=\"Destinos\" registros={registros} obterChave={r => r.id} colunas={[{id:\"cidade\", titulo:\"Cidade\", renderizar:r=>r.cidade, alinhamento:\"esquerda\"},{id:\"pais\", titulo:\"País\", renderizar:r=>r.pais, alinhamento:\"centro\"},{id:\"preco\", titulo:\"Preço\", renderizar:r=>r.preco, alinhamento:\"direita\"}]} />\n  );\n}\n" },
{ title: "Listrada 0 · compacta 0 · vazia 1", Preview: Example1, code: "import { Table } from '../components/Table/Table';\n\nexport default function ExemploPage() {\n  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [];\n  return (\n    <Table titulo=\"Destinos\" registros={registros} obterChave={r => r.id} colunas={[{id:\"cidade\", titulo:\"Cidade\", renderizar:r=>r.cidade, alinhamento:\"esquerda\"},{id:\"pais\", titulo:\"País\", renderizar:r=>r.pais, alinhamento:\"centro\"},{id:\"preco\", titulo:\"Preço\", renderizar:r=>r.preco, alinhamento:\"direita\"}]} mensagemVazia=\"Nenhuma viagem disponível.\" />\n  );\n}\n" },
{ title: "Listrada 0 · compacta 1 · vazia 0", Preview: Example2, code: "import { Table } from '../components/Table/Table';\n\nexport default function ExemploPage() {\n  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [{id:1,cidade:\"Gramado\",pais:\"Brasil\",preco:\"R$ 1.890\"},{id:2,cidade:\"Lima\",pais:\"Peru\",preco:\"R$ 2.100\"}];\n  return (\n    <Table titulo=\"Destinos\" registros={registros} obterChave={r => r.id} colunas={[{id:\"cidade\", titulo:\"Cidade\", renderizar:r=>r.cidade, alinhamento:\"esquerda\"},{id:\"pais\", titulo:\"País\", renderizar:r=>r.pais, alinhamento:\"centro\"},{id:\"preco\", titulo:\"Preço\", renderizar:r=>r.preco, alinhamento:\"direita\"}]} compacta />\n  );\n}\n" },
{ title: "Listrada 0 · compacta 1 · vazia 1", Preview: Example3, code: "import { Table } from '../components/Table/Table';\n\nexport default function ExemploPage() {\n  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [];\n  return (\n    <Table titulo=\"Destinos\" registros={registros} obterChave={r => r.id} colunas={[{id:\"cidade\", titulo:\"Cidade\", renderizar:r=>r.cidade, alinhamento:\"esquerda\"},{id:\"pais\", titulo:\"País\", renderizar:r=>r.pais, alinhamento:\"centro\"},{id:\"preco\", titulo:\"Preço\", renderizar:r=>r.preco, alinhamento:\"direita\"}]} compacta mensagemVazia=\"Nenhuma viagem disponível.\" />\n  );\n}\n" },
{ title: "Listrada 1 · compacta 0 · vazia 0", Preview: Example4, code: "import { Table } from '../components/Table/Table';\n\nexport default function ExemploPage() {\n  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [{id:1,cidade:\"Gramado\",pais:\"Brasil\",preco:\"R$ 1.890\"},{id:2,cidade:\"Lima\",pais:\"Peru\",preco:\"R$ 2.100\"}];\n  return (\n    <Table titulo=\"Destinos\" registros={registros} obterChave={r => r.id} colunas={[{id:\"cidade\", titulo:\"Cidade\", renderizar:r=>r.cidade, alinhamento:\"esquerda\"},{id:\"pais\", titulo:\"País\", renderizar:r=>r.pais, alinhamento:\"centro\"},{id:\"preco\", titulo:\"Preço\", renderizar:r=>r.preco, alinhamento:\"direita\"}]} listrada />\n  );\n}\n" },
{ title: "Listrada 1 · compacta 0 · vazia 1", Preview: Example5, code: "import { Table } from '../components/Table/Table';\n\nexport default function ExemploPage() {\n  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [];\n  return (\n    <Table titulo=\"Destinos\" registros={registros} obterChave={r => r.id} colunas={[{id:\"cidade\", titulo:\"Cidade\", renderizar:r=>r.cidade, alinhamento:\"esquerda\"},{id:\"pais\", titulo:\"País\", renderizar:r=>r.pais, alinhamento:\"centro\"},{id:\"preco\", titulo:\"Preço\", renderizar:r=>r.preco, alinhamento:\"direita\"}]} listrada mensagemVazia=\"Nenhuma viagem disponível.\" />\n  );\n}\n" },
{ title: "Listrada 1 · compacta 1 · vazia 0", Preview: Example6, code: "import { Table } from '../components/Table/Table';\n\nexport default function ExemploPage() {\n  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [{id:1,cidade:\"Gramado\",pais:\"Brasil\",preco:\"R$ 1.890\"},{id:2,cidade:\"Lima\",pais:\"Peru\",preco:\"R$ 2.100\"}];\n  return (\n    <Table titulo=\"Destinos\" registros={registros} obterChave={r => r.id} colunas={[{id:\"cidade\", titulo:\"Cidade\", renderizar:r=>r.cidade, alinhamento:\"esquerda\"},{id:\"pais\", titulo:\"País\", renderizar:r=>r.pais, alinhamento:\"centro\"},{id:\"preco\", titulo:\"Preço\", renderizar:r=>r.preco, alinhamento:\"direita\"}]} listrada compacta />\n  );\n}\n" },
{ title: "Listrada 1 · compacta 1 · vazia 1", Preview: Example7, code: "import { Table } from '../components/Table/Table';\n\nexport default function ExemploPage() {\n  const registros: {id:number;cidade:string;pais:string;preco:string}[] = [];\n  return (\n    <Table titulo=\"Destinos\" registros={registros} obterChave={r => r.id} colunas={[{id:\"cidade\", titulo:\"Cidade\", renderizar:r=>r.cidade, alinhamento:\"esquerda\"},{id:\"pais\", titulo:\"País\", renderizar:r=>r.pais, alinhamento:\"centro\"},{id:\"preco\", titulo:\"Preço\", renderizar:r=>r.preco, alinhamento:\"direita\"}]} listrada compacta mensagemVazia=\"Nenhuma viagem disponível.\" />\n  );\n}\n" },
{ title: "Mensagem vazia padrão", Preview: Example8, code: "import { Table } from '../components/Table/Table';\n\nexport default function ExemploPage() {\n  return (\n    <Table titulo=\"Reservas\" registros={[]} obterChave={(r: {id:number}) => r.id} colunas={[{id:\"id\",titulo:\"ID\",renderizar:r=>r.id}]} />\n  );\n}\n" }
] };
export default page;