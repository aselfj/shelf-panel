export const WorkstationStatus = {
  VACANT: 'vacant',
  OCCUPIED: 'occupied',
  MAINTENANCE: 'maintenance',
} as const;

export type WorkstationStatusType = typeof WorkstationStatus[keyof typeof WorkstationStatus];
