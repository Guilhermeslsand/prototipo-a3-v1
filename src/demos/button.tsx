import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';

import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example1() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example2() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example3() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example4() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example5() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example6() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example7() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example8() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example9() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example10() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example11() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example12() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example13() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example14() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example15() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example16() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example17() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example18() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example19() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example20() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example21() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example22() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example23() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example24() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example25() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example26() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example27() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example28() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example29() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example30() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example31() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example32() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example33() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example34() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example35() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example36() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example37() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example38() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example39() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example40() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example41() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example42() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example43() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example44() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example45() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example46() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example47() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example48() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example49() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example50() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example51() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example52() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example53() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example54() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example55() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example56() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example57() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example58() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example59() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example60() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example61() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example62() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example63() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example64() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example65() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example66() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example67() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example68() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example69() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example70() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example71() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example72() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example73() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example74() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example75() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example76() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example77() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example78() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example79() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example80() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example81() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example82() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example83() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example84() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example85() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example86() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example87() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example88() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example89() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example90() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example91() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example92() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example93() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example94() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example95() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="primario" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example96() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example97() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example98() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example99() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example100() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example101() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example102() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example103() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example104() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example105() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example106() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example107() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example108() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example109() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example110() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example111() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example112() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example113() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example114() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example115() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example116() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example117() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example118() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example119() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example120() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example121() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example122() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example123() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example124() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example125() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example126() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example127() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example128() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example129() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example130() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example131() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example132() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example133() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example134() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example135() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example136() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example137() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example138() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example139() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example140() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example141() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example142() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example143() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example144() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example145() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example146() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example147() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example148() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example149() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example150() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example151() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example152() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example153() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example154() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example155() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example156() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example157() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example158() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example159() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example160() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example161() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example162() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example163() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example164() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example165() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example166() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example167() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example168() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example169() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example170() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example171() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example172() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example173() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example174() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example175() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example176() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example177() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example178() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example179() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example180() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example181() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example182() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example183() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example184() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example185() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example186() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example187() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example188() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example189() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example190() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example191() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="secundario" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example192() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example193() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example194() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example195() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example196() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example197() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example198() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example199() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example200() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example201() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example202() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example203() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example204() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example205() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example206() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example207() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example208() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example209() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example210() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example211() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example212() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example213() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example214() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example215() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example216() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example217() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example218() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example219() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example220() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example221() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example222() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example223() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example224() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example225() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example226() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example227() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example228() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example229() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example230() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example231() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example232() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example233() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example234() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example235() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example236() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example237() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example238() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example239() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example240() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example241() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example242() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example243() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example244() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example245() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example246() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example247() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example248() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example249() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example250() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example251() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example252() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example253() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example254() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example255() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example256() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example257() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example258() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example259() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example260() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example261() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example262() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example263() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example264() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example265() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example266() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example267() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example268() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example269() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example270() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example271() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example272() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example273() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example274() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example275() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example276() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example277() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example278() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example279() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example280() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example281() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example282() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example283() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example284() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example285() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example286() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example287() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="contorno" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example288() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example289() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example290() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example291() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example292() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example293() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example294() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example295() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example296() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example297() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example298() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example299() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example300() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example301() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example302() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example303() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example304() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example305() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example306() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example307() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example308() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example309() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example310() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example311() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example312() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example313() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example314() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example315() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example316() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example317() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example318() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example319() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="pequeno" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example320() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example321() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example322() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example323() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example324() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example325() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example326() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example327() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example328() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example329() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example330() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example331() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example332() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example333() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example334() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example335() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example336() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example337() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example338() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example339() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example340() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example341() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example342() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example343() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example344() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example345() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example346() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example347() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example348() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example349() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example350() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example351() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="medio" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example352() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example353() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example354() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example355() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example356() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example357() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example358() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example359() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example360() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example361() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example362() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example363() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example364() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example365() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example366() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example367() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example368() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example369() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example370() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example371() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example372() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example373() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example374() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example375() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example376() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example377() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example378() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example379() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example380() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example381() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example382() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example383() {
  const [cliques, setCliques] = useState(0);
  return (
    <Button variante="perigo" tamanho="grande" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>
  );
}

function Example384() {
  return (
    <Button>Continuar</Button>
  );
}

function Example385() {
  const [msg, setMsg] = useState("");
  return (
    <form onSubmit={e => { e.preventDefault(); setMsg("Enviado"); }} onReset={() => setMsg("Reiniciado")}><input aria-label="Nome" defaultValue="Ana" /><div className="demo-inline"><Button type="submit">Enviar</Button><Button type="reset" variante="contorno">Limpar</Button></div><p>{msg}</p></form>
  );
}

const page: CatalogPage = { ...{"id": "button", "name": "Button", "category": "Ações e feedback", "description": "Botões de ação com variantes, tamanhos, ícones, estados e largura.", "componentPath": "src/components/Button/Button.tsx"}, demos: [
{ title: "primario · pequeno · normal · sem ícone · auto", Preview: Example0, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · normal · sem ícone · total", Preview: Example1, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · normal · esquerda · auto", Preview: Example2, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · normal · esquerda · total", Preview: Example3, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · normal · direita · auto", Preview: Example4, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · normal · direita · total", Preview: Example5, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · normal · ambos · auto", Preview: Example6, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · normal · ambos · total", Preview: Example7, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · disabled · sem ícone · auto", Preview: Example8, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · disabled · sem ícone · total", Preview: Example9, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · disabled · esquerda · auto", Preview: Example10, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · disabled · esquerda · total", Preview: Example11, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · disabled · direita · auto", Preview: Example12, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · disabled · direita · total", Preview: Example13, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · disabled · ambos · auto", Preview: Example14, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · disabled · ambos · total", Preview: Example15, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · carregando · sem ícone · auto", Preview: Example16, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · carregando · sem ícone · total", Preview: Example17, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · carregando · esquerda · auto", Preview: Example18, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · carregando · esquerda · total", Preview: Example19, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · carregando · direita · auto", Preview: Example20, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · carregando · direita · total", Preview: Example21, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · carregando · ambos · auto", Preview: Example22, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · carregando · ambos · total", Preview: Example23, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · ambos · sem ícone · auto", Preview: Example24, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · ambos · sem ícone · total", Preview: Example25, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · ambos · esquerda · auto", Preview: Example26, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · ambos · esquerda · total", Preview: Example27, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · ambos · direita · auto", Preview: Example28, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · ambos · direita · total", Preview: Example29, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · ambos · ambos · auto", Preview: Example30, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · pequeno · ambos · ambos · total", Preview: Example31, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · normal · sem ícone · auto", Preview: Example32, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · normal · sem ícone · total", Preview: Example33, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · normal · esquerda · auto", Preview: Example34, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · normal · esquerda · total", Preview: Example35, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · normal · direita · auto", Preview: Example36, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · normal · direita · total", Preview: Example37, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · normal · ambos · auto", Preview: Example38, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · normal · ambos · total", Preview: Example39, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · disabled · sem ícone · auto", Preview: Example40, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · disabled · sem ícone · total", Preview: Example41, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · disabled · esquerda · auto", Preview: Example42, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · disabled · esquerda · total", Preview: Example43, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · disabled · direita · auto", Preview: Example44, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · disabled · direita · total", Preview: Example45, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · disabled · ambos · auto", Preview: Example46, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · disabled · ambos · total", Preview: Example47, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · carregando · sem ícone · auto", Preview: Example48, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · carregando · sem ícone · total", Preview: Example49, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · carregando · esquerda · auto", Preview: Example50, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · carregando · esquerda · total", Preview: Example51, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · carregando · direita · auto", Preview: Example52, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · carregando · direita · total", Preview: Example53, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · carregando · ambos · auto", Preview: Example54, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · carregando · ambos · total", Preview: Example55, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · ambos · sem ícone · auto", Preview: Example56, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · ambos · sem ícone · total", Preview: Example57, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · ambos · esquerda · auto", Preview: Example58, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · ambos · esquerda · total", Preview: Example59, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · ambos · direita · auto", Preview: Example60, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · ambos · direita · total", Preview: Example61, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · ambos · ambos · auto", Preview: Example62, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · medio · ambos · ambos · total", Preview: Example63, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · normal · sem ícone · auto", Preview: Example64, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · normal · sem ícone · total", Preview: Example65, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · normal · esquerda · auto", Preview: Example66, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · normal · esquerda · total", Preview: Example67, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · normal · direita · auto", Preview: Example68, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · normal · direita · total", Preview: Example69, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · normal · ambos · auto", Preview: Example70, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · normal · ambos · total", Preview: Example71, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · disabled · sem ícone · auto", Preview: Example72, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · disabled · sem ícone · total", Preview: Example73, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · disabled · esquerda · auto", Preview: Example74, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · disabled · esquerda · total", Preview: Example75, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · disabled · direita · auto", Preview: Example76, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · disabled · direita · total", Preview: Example77, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · disabled · ambos · auto", Preview: Example78, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · disabled · ambos · total", Preview: Example79, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · carregando · sem ícone · auto", Preview: Example80, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · carregando · sem ícone · total", Preview: Example81, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · carregando · esquerda · auto", Preview: Example82, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · carregando · esquerda · total", Preview: Example83, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · carregando · direita · auto", Preview: Example84, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · carregando · direita · total", Preview: Example85, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · carregando · ambos · auto", Preview: Example86, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · carregando · ambos · total", Preview: Example87, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · ambos · sem ícone · auto", Preview: Example88, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · ambos · sem ícone · total", Preview: Example89, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · ambos · esquerda · auto", Preview: Example90, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · ambos · esquerda · total", Preview: Example91, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · ambos · direita · auto", Preview: Example92, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · ambos · direita · total", Preview: Example93, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · ambos · ambos · auto", Preview: Example94, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "primario · grande · ambos · ambos · total", Preview: Example95, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"primario\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · normal · sem ícone · auto", Preview: Example96, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · normal · sem ícone · total", Preview: Example97, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · normal · esquerda · auto", Preview: Example98, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · normal · esquerda · total", Preview: Example99, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · normal · direita · auto", Preview: Example100, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · normal · direita · total", Preview: Example101, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · normal · ambos · auto", Preview: Example102, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · normal · ambos · total", Preview: Example103, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · disabled · sem ícone · auto", Preview: Example104, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · disabled · sem ícone · total", Preview: Example105, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · disabled · esquerda · auto", Preview: Example106, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · disabled · esquerda · total", Preview: Example107, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · disabled · direita · auto", Preview: Example108, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · disabled · direita · total", Preview: Example109, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · disabled · ambos · auto", Preview: Example110, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · disabled · ambos · total", Preview: Example111, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · carregando · sem ícone · auto", Preview: Example112, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · carregando · sem ícone · total", Preview: Example113, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · carregando · esquerda · auto", Preview: Example114, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · carregando · esquerda · total", Preview: Example115, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · carregando · direita · auto", Preview: Example116, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · carregando · direita · total", Preview: Example117, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · carregando · ambos · auto", Preview: Example118, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · carregando · ambos · total", Preview: Example119, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · ambos · sem ícone · auto", Preview: Example120, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · ambos · sem ícone · total", Preview: Example121, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · ambos · esquerda · auto", Preview: Example122, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · ambos · esquerda · total", Preview: Example123, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · ambos · direita · auto", Preview: Example124, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · ambos · direita · total", Preview: Example125, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · ambos · ambos · auto", Preview: Example126, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · pequeno · ambos · ambos · total", Preview: Example127, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · normal · sem ícone · auto", Preview: Example128, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · normal · sem ícone · total", Preview: Example129, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · normal · esquerda · auto", Preview: Example130, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · normal · esquerda · total", Preview: Example131, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · normal · direita · auto", Preview: Example132, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · normal · direita · total", Preview: Example133, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · normal · ambos · auto", Preview: Example134, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · normal · ambos · total", Preview: Example135, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · disabled · sem ícone · auto", Preview: Example136, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · disabled · sem ícone · total", Preview: Example137, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · disabled · esquerda · auto", Preview: Example138, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · disabled · esquerda · total", Preview: Example139, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · disabled · direita · auto", Preview: Example140, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · disabled · direita · total", Preview: Example141, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · disabled · ambos · auto", Preview: Example142, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · disabled · ambos · total", Preview: Example143, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · carregando · sem ícone · auto", Preview: Example144, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · carregando · sem ícone · total", Preview: Example145, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · carregando · esquerda · auto", Preview: Example146, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · carregando · esquerda · total", Preview: Example147, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · carregando · direita · auto", Preview: Example148, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · carregando · direita · total", Preview: Example149, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · carregando · ambos · auto", Preview: Example150, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · carregando · ambos · total", Preview: Example151, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · ambos · sem ícone · auto", Preview: Example152, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · ambos · sem ícone · total", Preview: Example153, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · ambos · esquerda · auto", Preview: Example154, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · ambos · esquerda · total", Preview: Example155, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · ambos · direita · auto", Preview: Example156, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · ambos · direita · total", Preview: Example157, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · ambos · ambos · auto", Preview: Example158, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · medio · ambos · ambos · total", Preview: Example159, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · normal · sem ícone · auto", Preview: Example160, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · normal · sem ícone · total", Preview: Example161, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · normal · esquerda · auto", Preview: Example162, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · normal · esquerda · total", Preview: Example163, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · normal · direita · auto", Preview: Example164, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · normal · direita · total", Preview: Example165, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · normal · ambos · auto", Preview: Example166, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · normal · ambos · total", Preview: Example167, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · disabled · sem ícone · auto", Preview: Example168, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · disabled · sem ícone · total", Preview: Example169, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · disabled · esquerda · auto", Preview: Example170, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · disabled · esquerda · total", Preview: Example171, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · disabled · direita · auto", Preview: Example172, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · disabled · direita · total", Preview: Example173, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · disabled · ambos · auto", Preview: Example174, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · disabled · ambos · total", Preview: Example175, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · carregando · sem ícone · auto", Preview: Example176, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · carregando · sem ícone · total", Preview: Example177, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · carregando · esquerda · auto", Preview: Example178, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · carregando · esquerda · total", Preview: Example179, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · carregando · direita · auto", Preview: Example180, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · carregando · direita · total", Preview: Example181, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · carregando · ambos · auto", Preview: Example182, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · carregando · ambos · total", Preview: Example183, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · ambos · sem ícone · auto", Preview: Example184, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · ambos · sem ícone · total", Preview: Example185, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · ambos · esquerda · auto", Preview: Example186, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · ambos · esquerda · total", Preview: Example187, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · ambos · direita · auto", Preview: Example188, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · ambos · direita · total", Preview: Example189, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · ambos · ambos · auto", Preview: Example190, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "secundario · grande · ambos · ambos · total", Preview: Example191, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"secundario\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · normal · sem ícone · auto", Preview: Example192, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · normal · sem ícone · total", Preview: Example193, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · normal · esquerda · auto", Preview: Example194, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · normal · esquerda · total", Preview: Example195, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · normal · direita · auto", Preview: Example196, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · normal · direita · total", Preview: Example197, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · normal · ambos · auto", Preview: Example198, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · normal · ambos · total", Preview: Example199, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · disabled · sem ícone · auto", Preview: Example200, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · disabled · sem ícone · total", Preview: Example201, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · disabled · esquerda · auto", Preview: Example202, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · disabled · esquerda · total", Preview: Example203, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · disabled · direita · auto", Preview: Example204, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · disabled · direita · total", Preview: Example205, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · disabled · ambos · auto", Preview: Example206, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · disabled · ambos · total", Preview: Example207, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · carregando · sem ícone · auto", Preview: Example208, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · carregando · sem ícone · total", Preview: Example209, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · carregando · esquerda · auto", Preview: Example210, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · carregando · esquerda · total", Preview: Example211, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · carregando · direita · auto", Preview: Example212, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · carregando · direita · total", Preview: Example213, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · carregando · ambos · auto", Preview: Example214, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · carregando · ambos · total", Preview: Example215, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · ambos · sem ícone · auto", Preview: Example216, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · ambos · sem ícone · total", Preview: Example217, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · ambos · esquerda · auto", Preview: Example218, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · ambos · esquerda · total", Preview: Example219, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · ambos · direita · auto", Preview: Example220, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · ambos · direita · total", Preview: Example221, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · ambos · ambos · auto", Preview: Example222, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · pequeno · ambos · ambos · total", Preview: Example223, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · normal · sem ícone · auto", Preview: Example224, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · normal · sem ícone · total", Preview: Example225, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · normal · esquerda · auto", Preview: Example226, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · normal · esquerda · total", Preview: Example227, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · normal · direita · auto", Preview: Example228, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · normal · direita · total", Preview: Example229, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · normal · ambos · auto", Preview: Example230, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · normal · ambos · total", Preview: Example231, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · disabled · sem ícone · auto", Preview: Example232, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · disabled · sem ícone · total", Preview: Example233, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · disabled · esquerda · auto", Preview: Example234, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · disabled · esquerda · total", Preview: Example235, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · disabled · direita · auto", Preview: Example236, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · disabled · direita · total", Preview: Example237, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · disabled · ambos · auto", Preview: Example238, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · disabled · ambos · total", Preview: Example239, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · carregando · sem ícone · auto", Preview: Example240, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · carregando · sem ícone · total", Preview: Example241, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · carregando · esquerda · auto", Preview: Example242, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · carregando · esquerda · total", Preview: Example243, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · carregando · direita · auto", Preview: Example244, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · carregando · direita · total", Preview: Example245, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · carregando · ambos · auto", Preview: Example246, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · carregando · ambos · total", Preview: Example247, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · ambos · sem ícone · auto", Preview: Example248, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · ambos · sem ícone · total", Preview: Example249, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · ambos · esquerda · auto", Preview: Example250, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · ambos · esquerda · total", Preview: Example251, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · ambos · direita · auto", Preview: Example252, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · ambos · direita · total", Preview: Example253, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · ambos · ambos · auto", Preview: Example254, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · medio · ambos · ambos · total", Preview: Example255, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · normal · sem ícone · auto", Preview: Example256, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · normal · sem ícone · total", Preview: Example257, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · normal · esquerda · auto", Preview: Example258, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · normal · esquerda · total", Preview: Example259, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · normal · direita · auto", Preview: Example260, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · normal · direita · total", Preview: Example261, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · normal · ambos · auto", Preview: Example262, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · normal · ambos · total", Preview: Example263, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · disabled · sem ícone · auto", Preview: Example264, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · disabled · sem ícone · total", Preview: Example265, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · disabled · esquerda · auto", Preview: Example266, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · disabled · esquerda · total", Preview: Example267, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · disabled · direita · auto", Preview: Example268, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · disabled · direita · total", Preview: Example269, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · disabled · ambos · auto", Preview: Example270, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · disabled · ambos · total", Preview: Example271, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · carregando · sem ícone · auto", Preview: Example272, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · carregando · sem ícone · total", Preview: Example273, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · carregando · esquerda · auto", Preview: Example274, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · carregando · esquerda · total", Preview: Example275, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · carregando · direita · auto", Preview: Example276, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · carregando · direita · total", Preview: Example277, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · carregando · ambos · auto", Preview: Example278, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · carregando · ambos · total", Preview: Example279, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · ambos · sem ícone · auto", Preview: Example280, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · ambos · sem ícone · total", Preview: Example281, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · ambos · esquerda · auto", Preview: Example282, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · ambos · esquerda · total", Preview: Example283, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · ambos · direita · auto", Preview: Example284, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · ambos · direita · total", Preview: Example285, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · ambos · ambos · auto", Preview: Example286, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "contorno · grande · ambos · ambos · total", Preview: Example287, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"contorno\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · normal · sem ícone · auto", Preview: Example288, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · normal · sem ícone · total", Preview: Example289, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · normal · esquerda · auto", Preview: Example290, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · normal · esquerda · total", Preview: Example291, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · normal · direita · auto", Preview: Example292, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · normal · direita · total", Preview: Example293, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · normal · ambos · auto", Preview: Example294, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · normal · ambos · total", Preview: Example295, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · disabled · sem ícone · auto", Preview: Example296, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · disabled · sem ícone · total", Preview: Example297, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · disabled · esquerda · auto", Preview: Example298, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · disabled · esquerda · total", Preview: Example299, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · disabled · direita · auto", Preview: Example300, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · disabled · direita · total", Preview: Example301, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · disabled · ambos · auto", Preview: Example302, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · disabled · ambos · total", Preview: Example303, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · carregando · sem ícone · auto", Preview: Example304, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · carregando · sem ícone · total", Preview: Example305, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · carregando · esquerda · auto", Preview: Example306, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · carregando · esquerda · total", Preview: Example307, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · carregando · direita · auto", Preview: Example308, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · carregando · direita · total", Preview: Example309, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · carregando · ambos · auto", Preview: Example310, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · carregando · ambos · total", Preview: Example311, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · ambos · sem ícone · auto", Preview: Example312, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · ambos · sem ícone · total", Preview: Example313, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · ambos · esquerda · auto", Preview: Example314, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · ambos · esquerda · total", Preview: Example315, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · ambos · direita · auto", Preview: Example316, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · ambos · direita · total", Preview: Example317, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · ambos · ambos · auto", Preview: Example318, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · pequeno · ambos · ambos · total", Preview: Example319, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"pequeno\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · normal · sem ícone · auto", Preview: Example320, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · normal · sem ícone · total", Preview: Example321, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · normal · esquerda · auto", Preview: Example322, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · normal · esquerda · total", Preview: Example323, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · normal · direita · auto", Preview: Example324, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · normal · direita · total", Preview: Example325, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · normal · ambos · auto", Preview: Example326, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · normal · ambos · total", Preview: Example327, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · disabled · sem ícone · auto", Preview: Example328, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · disabled · sem ícone · total", Preview: Example329, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · disabled · esquerda · auto", Preview: Example330, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · disabled · esquerda · total", Preview: Example331, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · disabled · direita · auto", Preview: Example332, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · disabled · direita · total", Preview: Example333, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · disabled · ambos · auto", Preview: Example334, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · disabled · ambos · total", Preview: Example335, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · carregando · sem ícone · auto", Preview: Example336, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · carregando · sem ícone · total", Preview: Example337, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · carregando · esquerda · auto", Preview: Example338, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · carregando · esquerda · total", Preview: Example339, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · carregando · direita · auto", Preview: Example340, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · carregando · direita · total", Preview: Example341, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · carregando · ambos · auto", Preview: Example342, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · carregando · ambos · total", Preview: Example343, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · ambos · sem ícone · auto", Preview: Example344, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · ambos · sem ícone · total", Preview: Example345, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · ambos · esquerda · auto", Preview: Example346, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · ambos · esquerda · total", Preview: Example347, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · ambos · direita · auto", Preview: Example348, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · ambos · direita · total", Preview: Example349, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · ambos · ambos · auto", Preview: Example350, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · medio · ambos · ambos · total", Preview: Example351, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"medio\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · normal · sem ícone · auto", Preview: Example352, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · normal · sem ícone · total", Preview: Example353, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · normal · esquerda · auto", Preview: Example354, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · normal · esquerda · total", Preview: Example355, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · normal · direita · auto", Preview: Example356, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · normal · direita · total", Preview: Example357, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · normal · ambos · auto", Preview: Example358, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · normal · ambos · total", Preview: Example359, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · disabled · sem ícone · auto", Preview: Example360, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · disabled · sem ícone · total", Preview: Example361, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · disabled · esquerda · auto", Preview: Example362, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · disabled · esquerda · total", Preview: Example363, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · disabled · direita · auto", Preview: Example364, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · disabled · direita · total", Preview: Example365, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · disabled · ambos · auto", Preview: Example366, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · disabled · ambos · total", Preview: Example367, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · carregando · sem ícone · auto", Preview: Example368, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · carregando · sem ícone · total", Preview: Example369, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · carregando · esquerda · auto", Preview: Example370, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · carregando · esquerda · total", Preview: Example371, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · carregando · direita · auto", Preview: Example372, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · carregando · direita · total", Preview: Example373, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · carregando · ambos · auto", Preview: Example374, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · carregando · ambos · total", Preview: Example375, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · ambos · sem ícone · auto", Preview: Example376, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled carregando onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · ambos · sem ícone · total", Preview: Example377, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled carregando larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · ambos · esquerda · auto", Preview: Example378, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · ambos · esquerda · total", Preview: Example379, code: "import { useState } from 'react';\nimport { Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · ambos · direita · auto", Preview: Example380, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled carregando iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · ambos · direita · total", Preview: Example381, code: "import { useState } from 'react';\nimport { ArrowRight } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled carregando iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · ambos · ambos · auto", Preview: Example382, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "perigo · grande · ambos · ambos · total", Preview: Example383, code: "import { useState } from 'react';\nimport { ArrowRight, Plus } from 'lucide-react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [cliques, setCliques] = useState(0);\n  return (\n    <Button variante=\"perigo\" tamanho=\"grande\" disabled carregando iconeEsquerda={<Plus size={16} />} iconeDireita={<ArrowRight size={16} />} larguraTotal onClick={() => setCliques(c => c + 1)}>Ação ({cliques})</Button>\n  );\n}\n" },
{ title: "Padrão sem propriedades opcionais", Preview: Example384, code: "import { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  return (\n    <Button>Continuar</Button>\n  );\n}\n" },
{ title: "Submit, reset e atributos HTML", Preview: Example385, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <form onSubmit={e => { e.preventDefault(); setMsg(\"Enviado\"); }} onReset={() => setMsg(\"Reiniciado\")}><input aria-label=\"Nome\" defaultValue=\"Ana\" /><div className=\"demo-inline\"><Button type=\"submit\">Enviar</Button><Button type=\"reset\" variante=\"contorno\">Limpar</Button></div><p>{msg}</p></form>\n  );\n}\n" }
] };
export default page;