export const money = (valor: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
export const imageUrl = (imagem: string) => imagem;
