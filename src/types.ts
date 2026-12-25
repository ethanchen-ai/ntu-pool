export interface PoolHistoryPoint {
  date: string;
  day: string;
  time: string;
  value: number;
}

export interface TypicalHistoryPoint {
  time: string;
  avg?: number;
  netAvg: number;
}

export interface AnnouncementItem {
  title: string;
  url?: string;
}

export interface ClosureRecord {
  date: string;
  title: string;
  url?: string;
}

export interface DailySchedule {
  openMin: number;
  closeMin: number;
  crawlerOpenMin: number;
  isMaintenanceDay: boolean;
}

export interface CrawlerResult {
  poolCount?: number;
  skipped?: boolean;
  reason?: string;
}
