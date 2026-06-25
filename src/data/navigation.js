import {
  Blocks,
  CheckCircle2,
  Database,
  HardDrive,
  LineChart,
  Newspaper,
  Presentation,
  Repeat2,
  Settings,
  TrendingUp,
} from 'lucide-react';

export const navItems = [
  {
    id: 'analyst-dashboard',
    label: 'Analyst Dashboard',
    icon: Presentation,
    children: [
      { id: 'inbox', label: 'Inbox' },
      { id: 'company-pages', label: 'Company Pages' },
      { id: 'coverage-screener', label: 'Coverage Screener' },
      { id: 'market-monitor', label: 'Market Monitor' },
    ],
  },
  {
    id: 'data-inputs',
    label: 'Data Inputs',
    icon: Database,
    children: [
      { id: 'single-stock', label: 'Single Stock' },
      {
        id: 'index-data',
        label: 'Index Data',
        children: [
          { id: 'stoxx', label: 'STOXX' },
          { id: 'sp', label: 'S&P' },
          { id: 'ftsee', label: 'FTSEE' },
        ],
      },
      {
        id: 'market-data',
        label: 'Market Data',
        children: [
          { id: 'eurex', label: 'Eurex' },
          { id: 'eodhd', label: 'EODHD' },
          { id: 'lseg', label: 'LSEG' },
        ],
      },
    ],
  },
  {
    id: 'data-validations',
    label: 'Data Validations',
    icon: CheckCircle2,
    children: [
      { id: 'approvals', label: 'Approvals' },
      { id: 'checks-errors', label: 'Checks/Errors' },
      { id: 'announcement-tracker', label: 'Announcement Tracker' },
    ],
  },
  {
    id: 'index-pages',
    label: 'Index Pages',
    icon: TrendingUp,
    children: [
      { id: 'sx5e', label: 'SX5E' },
      { id: 'sx7e', label: 'SX7E' },
      { id: 'ftse100', label: 'FTSE100' },
      { id: 'sd3e', label: 'SD3E' },
    ],
  },
  {
    id: 'index-rebalance',
    label: 'Index Rebalance',
    icon: Repeat2,
    children: [{ id: 'probabilities', label: 'Probabilities' }],
  },
  {
    id: 'corp-actions',
    label: 'Corp Actions',
    icon: CheckCircle2,
  },
  {
    id: 'd1-newsroom',
    label: 'D1 Newsroom',
    icon: Newspaper,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: HardDrive,
  },
];

export function flattenPages(items) {
  return items.flatMap((item) => {
    if (item.children?.length) {
      return flattenPages(item.children);
    }

    return item;
  });
}

export function getFirstPageId(items) {
  const [firstItem] = flattenPages(items);

  return firstItem?.id;
}

export const fallbackIcon = Blocks;
export const pageIcon = LineChart;
