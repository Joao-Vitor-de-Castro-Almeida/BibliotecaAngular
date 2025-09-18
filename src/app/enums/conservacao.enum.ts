export enum Conservacao {
  EXCELENTE = 0,
  BOM = 1,
  MARCAS_DE_USO = 2,
  GASTO = 3
}

export const ConservacaoLabel: Record<Conservacao, string> = {
  [Conservacao.EXCELENTE]: 'EXCELENTE',
  [Conservacao.BOM]: 'BOM',
  [Conservacao.MARCAS_DE_USO]: 'MARCAS DE USO',
  [Conservacao.GASTO]: 'GASTO'
};
