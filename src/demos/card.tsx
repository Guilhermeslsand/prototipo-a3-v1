import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Card, CardCabecalho, CardCorpo, CardRodape } from '../components/Card/Card';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <><Card variante="padrao">Conteúdo livre</Card></>
  );
}

function Example1() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="padrao"> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example2() {
  return (
    <><Card variante="padrao"> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example3() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="padrao"> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example4() {
  return (
    <><Card variante="padrao"> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>
  );
}

function Example5() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="padrao"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example6() {
  return (
    <><Card variante="padrao"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example7() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="padrao"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example8() {
  return (
    <><Card variante="padrao" semEspacamento>Conteúdo livre</Card></>
  );
}

function Example9() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="padrao" semEspacamento> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example10() {
  return (
    <><Card variante="padrao" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example11() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="padrao" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example12() {
  return (
    <><Card variante="padrao" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>
  );
}

function Example13() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="padrao" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example14() {
  return (
    <><Card variante="padrao" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example15() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="padrao" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example16() {
  return (
    <><Card variante="elevado">Conteúdo livre</Card></>
  );
}

function Example17() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="elevado"> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example18() {
  return (
    <><Card variante="elevado"> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example19() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="elevado"> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example20() {
  return (
    <><Card variante="elevado"> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>
  );
}

function Example21() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="elevado"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example22() {
  return (
    <><Card variante="elevado"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example23() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="elevado"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example24() {
  return (
    <><Card variante="elevado" semEspacamento>Conteúdo livre</Card></>
  );
}

function Example25() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="elevado" semEspacamento> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example26() {
  return (
    <><Card variante="elevado" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example27() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="elevado" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example28() {
  return (
    <><Card variante="elevado" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>
  );
}

function Example29() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="elevado" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example30() {
  return (
    <><Card variante="elevado" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example31() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="elevado" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example32() {
  return (
    <><Card variante="selecionado">Conteúdo livre</Card></>
  );
}

function Example33() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="selecionado"> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example34() {
  return (
    <><Card variante="selecionado"> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example35() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="selecionado"> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example36() {
  return (
    <><Card variante="selecionado"> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>
  );
}

function Example37() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="selecionado"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example38() {
  return (
    <><Card variante="selecionado"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example39() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="selecionado"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example40() {
  return (
    <><Card variante="selecionado" semEspacamento>Conteúdo livre</Card></>
  );
}

function Example41() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="selecionado" semEspacamento> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example42() {
  return (
    <><Card variante="selecionado" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example43() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="selecionado" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example44() {
  return (
    <><Card variante="selecionado" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>
  );
}

function Example45() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="selecionado" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example46() {
  return (
    <><Card variante="selecionado" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>
  );
}

function Example47() {
  const [msg, setMsg] = useState("");
  return (
    <><Card variante="selecionado" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante="contorno" onClick={() => setMsg("Detalhes selecionados")}>Detalhes</Button></CardRodape></Card>{msg && <p role="status">{msg}</p>}</>
  );
}

function Example48() {
  return (
    <Card className="demo-card-custom">Cartão personalizado</Card>
  );
}

const page: CatalogPage = { ...{"id": "card", "name": "Card", "category": "Layout e navegação", "description": "Cartões e composição de cabeçalho, corpo e rodapé.", "componentPath": "src/components/Card/Card.tsx"}, demos: [
{ title: "padrao · com espaço · cabeçalho 0 / corpo 0 / rodapé 0", Preview: Example0, code: "import { Card } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"padrao\">Conteúdo livre</Card></>\n  );\n}\n" },
{ title: "padrao · com espaço · cabeçalho 0 / corpo 0 / rodapé 1", Preview: Example1, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"padrao\"> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "padrao · com espaço · cabeçalho 0 / corpo 1 / rodapé 0", Preview: Example2, code: "import { Card, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"padrao\"> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "padrao · com espaço · cabeçalho 0 / corpo 1 / rodapé 1", Preview: Example3, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"padrao\"> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "padrao · com espaço · cabeçalho 1 / corpo 0 / rodapé 0", Preview: Example4, code: "import { Card, CardCabecalho } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"padrao\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>\n  );\n}\n" },
{ title: "padrao · com espaço · cabeçalho 1 / corpo 0 / rodapé 1", Preview: Example5, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"padrao\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "padrao · com espaço · cabeçalho 1 / corpo 1 / rodapé 0", Preview: Example6, code: "import { Card, CardCabecalho, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"padrao\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "padrao · com espaço · cabeçalho 1 / corpo 1 / rodapé 1", Preview: Example7, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"padrao\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "padrao · sem espaço · cabeçalho 0 / corpo 0 / rodapé 0", Preview: Example8, code: "import { Card } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"padrao\" semEspacamento>Conteúdo livre</Card></>\n  );\n}\n" },
{ title: "padrao · sem espaço · cabeçalho 0 / corpo 0 / rodapé 1", Preview: Example9, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"padrao\" semEspacamento> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "padrao · sem espaço · cabeçalho 0 / corpo 1 / rodapé 0", Preview: Example10, code: "import { Card, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"padrao\" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "padrao · sem espaço · cabeçalho 0 / corpo 1 / rodapé 1", Preview: Example11, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"padrao\" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "padrao · sem espaço · cabeçalho 1 / corpo 0 / rodapé 0", Preview: Example12, code: "import { Card, CardCabecalho } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"padrao\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>\n  );\n}\n" },
{ title: "padrao · sem espaço · cabeçalho 1 / corpo 0 / rodapé 1", Preview: Example13, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"padrao\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "padrao · sem espaço · cabeçalho 1 / corpo 1 / rodapé 0", Preview: Example14, code: "import { Card, CardCabecalho, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"padrao\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "padrao · sem espaço · cabeçalho 1 / corpo 1 / rodapé 1", Preview: Example15, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"padrao\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "elevado · com espaço · cabeçalho 0 / corpo 0 / rodapé 0", Preview: Example16, code: "import { Card } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"elevado\">Conteúdo livre</Card></>\n  );\n}\n" },
{ title: "elevado · com espaço · cabeçalho 0 / corpo 0 / rodapé 1", Preview: Example17, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"elevado\"> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "elevado · com espaço · cabeçalho 0 / corpo 1 / rodapé 0", Preview: Example18, code: "import { Card, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"elevado\"> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "elevado · com espaço · cabeçalho 0 / corpo 1 / rodapé 1", Preview: Example19, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"elevado\"> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "elevado · com espaço · cabeçalho 1 / corpo 0 / rodapé 0", Preview: Example20, code: "import { Card, CardCabecalho } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"elevado\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>\n  );\n}\n" },
{ title: "elevado · com espaço · cabeçalho 1 / corpo 0 / rodapé 1", Preview: Example21, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"elevado\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "elevado · com espaço · cabeçalho 1 / corpo 1 / rodapé 0", Preview: Example22, code: "import { Card, CardCabecalho, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"elevado\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "elevado · com espaço · cabeçalho 1 / corpo 1 / rodapé 1", Preview: Example23, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"elevado\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "elevado · sem espaço · cabeçalho 0 / corpo 0 / rodapé 0", Preview: Example24, code: "import { Card } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"elevado\" semEspacamento>Conteúdo livre</Card></>\n  );\n}\n" },
{ title: "elevado · sem espaço · cabeçalho 0 / corpo 0 / rodapé 1", Preview: Example25, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"elevado\" semEspacamento> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "elevado · sem espaço · cabeçalho 0 / corpo 1 / rodapé 0", Preview: Example26, code: "import { Card, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"elevado\" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "elevado · sem espaço · cabeçalho 0 / corpo 1 / rodapé 1", Preview: Example27, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"elevado\" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "elevado · sem espaço · cabeçalho 1 / corpo 0 / rodapé 0", Preview: Example28, code: "import { Card, CardCabecalho } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"elevado\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>\n  );\n}\n" },
{ title: "elevado · sem espaço · cabeçalho 1 / corpo 0 / rodapé 1", Preview: Example29, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"elevado\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "elevado · sem espaço · cabeçalho 1 / corpo 1 / rodapé 0", Preview: Example30, code: "import { Card, CardCabecalho, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"elevado\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "elevado · sem espaço · cabeçalho 1 / corpo 1 / rodapé 1", Preview: Example31, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"elevado\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "selecionado · com espaço · cabeçalho 0 / corpo 0 / rodapé 0", Preview: Example32, code: "import { Card } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"selecionado\">Conteúdo livre</Card></>\n  );\n}\n" },
{ title: "selecionado · com espaço · cabeçalho 0 / corpo 0 / rodapé 1", Preview: Example33, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"selecionado\"> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "selecionado · com espaço · cabeçalho 0 / corpo 1 / rodapé 0", Preview: Example34, code: "import { Card, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"selecionado\"> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "selecionado · com espaço · cabeçalho 0 / corpo 1 / rodapé 1", Preview: Example35, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"selecionado\"> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "selecionado · com espaço · cabeçalho 1 / corpo 0 / rodapé 0", Preview: Example36, code: "import { Card, CardCabecalho } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"selecionado\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>\n  );\n}\n" },
{ title: "selecionado · com espaço · cabeçalho 1 / corpo 0 / rodapé 1", Preview: Example37, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"selecionado\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "selecionado · com espaço · cabeçalho 1 / corpo 1 / rodapé 0", Preview: Example38, code: "import { Card, CardCabecalho, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"selecionado\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "selecionado · com espaço · cabeçalho 1 / corpo 1 / rodapé 1", Preview: Example39, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"selecionado\"> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "selecionado · sem espaço · cabeçalho 0 / corpo 0 / rodapé 0", Preview: Example40, code: "import { Card } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"selecionado\" semEspacamento>Conteúdo livre</Card></>\n  );\n}\n" },
{ title: "selecionado · sem espaço · cabeçalho 0 / corpo 0 / rodapé 1", Preview: Example41, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"selecionado\" semEspacamento> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "selecionado · sem espaço · cabeçalho 0 / corpo 1 / rodapé 0", Preview: Example42, code: "import { Card, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"selecionado\" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "selecionado · sem espaço · cabeçalho 0 / corpo 1 / rodapé 1", Preview: Example43, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"selecionado\" semEspacamento> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "selecionado · sem espaço · cabeçalho 1 / corpo 0 / rodapé 0", Preview: Example44, code: "import { Card, CardCabecalho } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"selecionado\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho></Card></>\n  );\n}\n" },
{ title: "selecionado · sem espaço · cabeçalho 1 / corpo 0 / rodapé 1", Preview: Example45, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"selecionado\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "selecionado · sem espaço · cabeçalho 1 / corpo 1 / rodapé 0", Preview: Example46, code: "import { Card, CardCabecalho, CardCorpo } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <><Card variante=\"selecionado\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo></Card></>\n  );\n}\n" },
{ title: "selecionado · sem espaço · cabeçalho 1 / corpo 1 / rodapé 1", Preview: Example47, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Card, CardCabecalho, CardCorpo, CardRodape } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <><Card variante=\"selecionado\" semEspacamento> <CardCabecalho><strong>Reserva</strong></CardCabecalho> <CardCorpo>Detalhes da viagem.</CardCorpo> <CardRodape><Button variante=\"contorno\" onClick={() => setMsg(\"Detalhes selecionados\")}>Detalhes</Button></CardRodape></Card>{msg && <p role=\"status\">{msg}</p>}</>\n  );\n}\n" },
{ title: "Classe adicional", Preview: Example48, code: "import { Card } from '../components/Card/Card';\n\nexport default function ExemploPage() {\n  return (\n    <Card className=\"demo-card-custom\">Cartão personalizado</Card>\n  );\n}\n" }
] };
export default page;