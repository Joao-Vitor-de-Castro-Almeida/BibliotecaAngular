export enum Status {
  NAOLIDO = 0,
  LENDO = 1,
  LIDO = 2
}

export const StatusLabel: Record<Status, string> = {
  [Status.NAOLIDO]: 'NÃO LIDO',
  [Status.LENDO]: 'LENDO',
  [Status.LIDO]: 'LIDO'
};
