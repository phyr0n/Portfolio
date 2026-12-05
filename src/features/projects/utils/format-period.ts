import type { ProjectPeriod } from '@/features/projects/types/project';

const MONTHS = [ 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December' ];

type PeriodStyle = 'short' | 'long';

function formatDate(date: string, style: PeriodStyle): string {
  const [year, month] = date.split('-');
  if (!month) return year;

  const name = MONTHS[Number(month) - 1];
  return `${style === 'short' ? name.slice(0, 3) + '.' : name} ${year}`;
}

export default function formatPeriod({ start, end }: ProjectPeriod, style: PeriodStyle = 'long'): string {
  const from = formatDate(start, style);
  const to = end ? formatDate(end, style) : 'Present';
  return from === to ? from : `${from} – ${to}`;
}
