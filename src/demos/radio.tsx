import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { OpcaoRadio, GrupoRadio } from '../components/OptionRadio/OptionRadio';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  const [valor, setValor] = useState("aviao");
  const nome = "transporte-" + useId();
  return (
    <GrupoRadio titulo="Transporte"><OpcaoRadio nome={nome} valor="aviao" rotulo="Avião" variante="padrao" checked={valor === "aviao"} onChange={() => setValor("aviao")} /><OpcaoRadio nome={nome} valor="onibus" rotulo="Ônibus" variante="padrao" checked={valor === "onibus"} onChange={() => setValor("onibus")} /><OpcaoRadio nome={nome} valor="trem" rotulo="Trem" variante="padrao" disabled /><OpcaoRadio nome={nome + "-fixo"} valor="fixo" rotulo="Indisponível (marcado)" variante="padrao" defaultChecked disabled /></GrupoRadio>
  );
}

function Example1() {
  const [valor, setValor] = useState("aviao");
  const nome = "transporte-" + useId();
  return (
    <GrupoRadio titulo="Transporte"><OpcaoRadio nome={nome} valor="aviao" rotulo="Avião" variante="padrao" checked={valor === "aviao"} onChange={() => setValor("aviao")} descricao="Mais rápido" /><OpcaoRadio nome={nome} valor="onibus" rotulo="Ônibus" variante="padrao" checked={valor === "onibus"} onChange={() => setValor("onibus")} descricao="Mais econômico" /><OpcaoRadio nome={nome} valor="trem" rotulo="Trem" variante="padrao" disabled /><OpcaoRadio nome={nome + "-fixo"} valor="fixo" rotulo="Indisponível (marcado)" variante="padrao" defaultChecked disabled /></GrupoRadio>
  );
}

function Example2() {
  const [valor, setValor] = useState("aviao");
  const nome = "transporte-" + useId();
  return (
    <GrupoRadio titulo="Transporte"><OpcaoRadio nome={nome} valor="aviao" rotulo="Avião" variante="cartao" checked={valor === "aviao"} onChange={() => setValor("aviao")} /><OpcaoRadio nome={nome} valor="onibus" rotulo="Ônibus" variante="cartao" checked={valor === "onibus"} onChange={() => setValor("onibus")} /><OpcaoRadio nome={nome} valor="trem" rotulo="Trem" variante="cartao" disabled /><OpcaoRadio nome={nome + "-fixo"} valor="fixo" rotulo="Indisponível (marcado)" variante="cartao" defaultChecked disabled /></GrupoRadio>
  );
}

function Example3() {
  const [valor, setValor] = useState("aviao");
  const nome = "transporte-" + useId();
  return (
    <GrupoRadio titulo="Transporte"><OpcaoRadio nome={nome} valor="aviao" rotulo="Avião" variante="cartao" checked={valor === "aviao"} onChange={() => setValor("aviao")} descricao="Mais rápido" /><OpcaoRadio nome={nome} valor="onibus" rotulo="Ônibus" variante="cartao" checked={valor === "onibus"} onChange={() => setValor("onibus")} descricao="Mais econômico" /><OpcaoRadio nome={nome} valor="trem" rotulo="Trem" variante="cartao" disabled /><OpcaoRadio nome={nome + "-fixo"} valor="fixo" rotulo="Indisponível (marcado)" variante="cartao" defaultChecked disabled /></GrupoRadio>
  );
}

function Example4() {
  const nome = useId();
  return (
    <GrupoRadio titulo="Classe"><OpcaoRadio nome={nome} valor="eco" rotulo="Econômica" defaultChecked required /><OpcaoRadio nome={nome} valor="exec" rotulo="Executiva" /></GrupoRadio>
  );
}

const page: CatalogPage = { ...{"id": "radio", "name": "OptionRadio / GrupoRadio", "category": "Formulários", "description": "Opções mutuamente exclusivas com variante padrão ou cartão.", "componentPath": "src/components/OptionRadio/OptionRadio.tsx"}, demos: [
{ title: "padrao · sem descrição · marcado, desmarcado e bloqueado", Preview: Example0, code: "import { useState } from 'react';\nimport { OpcaoRadio, GrupoRadio } from '../components/OptionRadio/OptionRadio';\nimport { useId } from 'react';\n\nexport default function ExemploPage() {\n  const [valor, setValor] = useState(\"aviao\");\n  const nome = \"transporte-\" + useId();\n  return (\n    <GrupoRadio titulo=\"Transporte\"><OpcaoRadio nome={nome} valor=\"aviao\" rotulo=\"Avião\" variante=\"padrao\" checked={valor === \"aviao\"} onChange={() => setValor(\"aviao\")} /><OpcaoRadio nome={nome} valor=\"onibus\" rotulo=\"Ônibus\" variante=\"padrao\" checked={valor === \"onibus\"} onChange={() => setValor(\"onibus\")} /><OpcaoRadio nome={nome} valor=\"trem\" rotulo=\"Trem\" variante=\"padrao\" disabled /><OpcaoRadio nome={nome + \"-fixo\"} valor=\"fixo\" rotulo=\"Indisponível (marcado)\" variante=\"padrao\" defaultChecked disabled /></GrupoRadio>\n  );\n}\n" },
{ title: "padrao · com descrição · marcado, desmarcado e bloqueado", Preview: Example1, code: "import { useState } from 'react';\nimport { OpcaoRadio, GrupoRadio } from '../components/OptionRadio/OptionRadio';\nimport { useId } from 'react';\n\nexport default function ExemploPage() {\n  const [valor, setValor] = useState(\"aviao\");\n  const nome = \"transporte-\" + useId();\n  return (\n    <GrupoRadio titulo=\"Transporte\"><OpcaoRadio nome={nome} valor=\"aviao\" rotulo=\"Avião\" variante=\"padrao\" checked={valor === \"aviao\"} onChange={() => setValor(\"aviao\")} descricao=\"Mais rápido\" /><OpcaoRadio nome={nome} valor=\"onibus\" rotulo=\"Ônibus\" variante=\"padrao\" checked={valor === \"onibus\"} onChange={() => setValor(\"onibus\")} descricao=\"Mais econômico\" /><OpcaoRadio nome={nome} valor=\"trem\" rotulo=\"Trem\" variante=\"padrao\" disabled /><OpcaoRadio nome={nome + \"-fixo\"} valor=\"fixo\" rotulo=\"Indisponível (marcado)\" variante=\"padrao\" defaultChecked disabled /></GrupoRadio>\n  );\n}\n" },
{ title: "cartao · sem descrição · marcado, desmarcado e bloqueado", Preview: Example2, code: "import { useState } from 'react';\nimport { OpcaoRadio, GrupoRadio } from '../components/OptionRadio/OptionRadio';\nimport { useId } from 'react';\n\nexport default function ExemploPage() {\n  const [valor, setValor] = useState(\"aviao\");\n  const nome = \"transporte-\" + useId();\n  return (\n    <GrupoRadio titulo=\"Transporte\"><OpcaoRadio nome={nome} valor=\"aviao\" rotulo=\"Avião\" variante=\"cartao\" checked={valor === \"aviao\"} onChange={() => setValor(\"aviao\")} /><OpcaoRadio nome={nome} valor=\"onibus\" rotulo=\"Ônibus\" variante=\"cartao\" checked={valor === \"onibus\"} onChange={() => setValor(\"onibus\")} /><OpcaoRadio nome={nome} valor=\"trem\" rotulo=\"Trem\" variante=\"cartao\" disabled /><OpcaoRadio nome={nome + \"-fixo\"} valor=\"fixo\" rotulo=\"Indisponível (marcado)\" variante=\"cartao\" defaultChecked disabled /></GrupoRadio>\n  );\n}\n" },
{ title: "cartao · com descrição · marcado, desmarcado e bloqueado", Preview: Example3, code: "import { useState } from 'react';\nimport { OpcaoRadio, GrupoRadio } from '../components/OptionRadio/OptionRadio';\nimport { useId } from 'react';\n\nexport default function ExemploPage() {\n  const [valor, setValor] = useState(\"aviao\");\n  const nome = \"transporte-\" + useId();\n  return (\n    <GrupoRadio titulo=\"Transporte\"><OpcaoRadio nome={nome} valor=\"aviao\" rotulo=\"Avião\" variante=\"cartao\" checked={valor === \"aviao\"} onChange={() => setValor(\"aviao\")} descricao=\"Mais rápido\" /><OpcaoRadio nome={nome} valor=\"onibus\" rotulo=\"Ônibus\" variante=\"cartao\" checked={valor === \"onibus\"} onChange={() => setValor(\"onibus\")} descricao=\"Mais econômico\" /><OpcaoRadio nome={nome} valor=\"trem\" rotulo=\"Trem\" variante=\"cartao\" disabled /><OpcaoRadio nome={nome + \"-fixo\"} valor=\"fixo\" rotulo=\"Indisponível (marcado)\" variante=\"cartao\" defaultChecked disabled /></GrupoRadio>\n  );\n}\n" },
{ title: "Não controlado e obrigatório", Preview: Example4, code: "import { OpcaoRadio, GrupoRadio } from '../components/OptionRadio/OptionRadio';\nimport { useId } from 'react';\n\nexport default function ExemploPage() {\n  const nome = useId();\n  return (\n    <GrupoRadio titulo=\"Classe\"><OpcaoRadio nome={nome} valor=\"eco\" rotulo=\"Econômica\" defaultChecked required /><OpcaoRadio nome={nome} valor=\"exec\" rotulo=\"Executiva\" /></GrupoRadio>\n  );\n}\n" }
] };
export default page;