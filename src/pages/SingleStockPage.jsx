import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { Edit3, Expand, Plus, Trash2 } from 'lucide-react';
import { Fragment, useEffect, useMemo, useState } from 'react';
import ResizableSortableTable from '../components/page-builder/ResizableSortableTable.jsx';
import {
  singleStockCompanies,
  singleStockTables,
} from '../data/singleStockTables.js';

const STORAGE_KEY = 'octopus-single-stock-layout';
const defaultSizes = Object.fromEntries(
  singleStockTables.map((table) => [
    table.id,
    { width: 560, height: 320 },
  ])
);
const defaultOrder = singleStockTables.map((table) => table.id);
const singleStockTabs = [
  { id: 'fundamental-tile', label: 'Fundamental Tile' },
  { id: 'dividend-tile', label: 'Dividend Tile' },
  { id: 'share-capital', label: 'Share Capital' },
  { id: 'event-calendar', label: 'Event Calendar' },
  { id: 'analyst-comment', label: 'Analyst Comment' },
  { id: 'activity-log', label: 'Activity Log' },
  { id: 'po-policy', label: 'PO Policy' },
  { id: 'quotes', label: 'Quotes' },
  { id: 'research', label: 'Research' },
];
const years = [
  '2017',
  '2018',
  '2019',
  '2020',
  '2021',
  '2022',
  '2023',
  '2024',
  '2025',
  '2026',
  '2027',
  '2028',
  '2029',
  '2030',
];
const financialRows = [
  { label: 'Sales Consensus', type: 'section', values: ['', '', '', '', '', '', '', '', '', '50,477', '55,077', '59,071', '63,471', '67,661'] },
  { label: 'Sales growth (%)', values: ['', '', '', '', '', '', '', '', '', '13.0%', '9.1%', '7.3%', '7.4%', '6.6%'] },
  { label: 'Sales', type: 'actual', values: ['27,390', '30,578', '31,904', '34,608', '43,075', '43,653', '40,109', '41,950', '44,666', '50,477', '55,077', '59,071', '63,471', '67,661'] },
  { label: 'Sales growth (%)', type: 'input', values: ['', '11.6%', '4.3%', '8.5%', '24.5%', '1.3%', '-8.1%', '4.6%', '6.5%', '13.0%', '9.1%', '7.3%', '7.4%', '6.6%'] },
  { type: 'divider' },
  { label: 'Reported EBIT Consensus', type: 'section', values: ['', '', '', '', '', '', '', '', '', '11,696', '13,061', '14,465', '15,662', '17,421'] },
  { label: 'EBIT Margin (%)', values: ['', '', '', '', '', '', '', '', '', '23.2%', '23.7%', '24.5%', '24.7%', '25.7%'] },
  { label: 'Reported EBIT', type: 'actual', values: ['5,976', '6,555', '7,110', '8,009', '11,324', '11,231', '8,911', '9,295', '10,374', '11,696', '13,061', '14,465', '15,662', '17,421'] },
  { label: 'EBIT growth (%)', values: ['', '9.7%', '8.5%', '12.6%', '41.4%', '-0.8%', '-20.7%', '4.3%', '11.6%', '12.7%', '11.7%', '10.7%', '8.3%', '11.2%'] },
  { label: 'EBIT margin (%)', type: 'input', values: ['21.8%', '21.4%', '22.3%', '23.1%', '26.3%', '25.7%', '22.2%', '22.2%', '23.2%', '23.2%', '23.7%', '24.5%', '24.7%', '25.7%'] },
  { label: 'EBIT margin change (bp)', values: ['', '-38', '85', '86', '315', '-56', '-351', '-6', '107', '-6', '54', '77', '19', '107'] },
  { type: 'divider' },
  { label: 'Adjusted net income Consensus', type: 'section', values: ['', '', '', '', '', '', '', '', '', '9,588', '10,568', '11,796', '13,025', '14,509'] },
  { label: 'Adjusted net income', type: 'actual', values: ['4,400', '5,131', '5,810', '6,552', '9,367', '9,466', '7,802', '8,200', '9,032', '9,588', '10,568', '11,796', '13,025', '14,509'] },
  { label: 'NI growth (%)', values: ['', '16.6%', '13.2%', '12.8%', '43.0%', '1.1%', '-17.6%', '5.1%', '10.1%', '6.2%', '10.2%', '11.6%', '10.4%', '11.4%'] },
  { label: 'NI margin (%)', type: 'input', values: ['16.1%', '16.8%', '18.2%', '18.9%', '21.7%', '21.7%', '19.5%', '19.5%', '20.2%', '19.0%', '19.2%', '20.0%', '20.5%', '21.4%'] },
  { type: 'divider' },
  { label: 'Reported net income consensus', type: 'section', values: ['', '', '', '', '', '', '', '', '', '7,196', '8,288', '9,490', '10,983', '11,744'] },
  { label: 'Reported net income', type: 'actual', values: ['353', '2,334', '3,687', '4,471', '7,071', '6,933', '5,723', '13,402', '6,875', '7,196', '8,288', '9,490', '10,983', '11,744'] },
  { label: 'NI growth (%)', values: ['', '561.2%', '58.0%', '21.3%', '58.2%', '-2.0%', '-17.5%', '134.2%', '-48.7%', '4.7%', '15.2%', '14.5%', '15.7%', '6.9%'] },
];
const dividendYears = [
  {
    year: 'FY 2023',
    rows: [
      ['P1', 'Interim', '1.50', 'Announced', '07 Feb 2023', '-', 'Announced', '16 Feb 2023', '-', 'Announced', '-', 'None'],
      ['P2', 'Interim', '1.50', 'Announced', '09 May 2023', '-', 'Announced', '18 May 2023', '-', 'Announced', '-', 'None'],
      ['P3', 'Interim', '1.50', 'Announced', '11 Aug 2023', '-', 'Announced', '18 Aug 2023', '-', 'Announced', '-', 'None'],
      ['P4', 'Final', '1.50', 'Announced', '07 Nov 2023', '-', 'Announced', '16 Nov 2023', '-', 'Announced', '-', 'None'],
    ],
  },
  {
    year: 'FY 2024',
    rows: [
      ['P1', 'Interim', '1.51', 'Announced', '06 Feb 2024', '-', 'Announced', '15 Feb 2024', '-', 'Announced', '-', 'None'],
      ['P2', 'Interim', '0.70', 'Announced', '14 May 2024', '-', 'Announced', '23 May 2024', '-', 'Announced', '-', 'None'],
      ['P3', 'Interim', '0.70', 'Announced', '16 Aug 2024', '-', 'Announced', '26 Aug 2024', '-', 'Announced', '-', 'None'],
      ['P4', 'Final', '0.70', 'Announced', '05 Nov 2024', '-', 'Announced', '15 Nov 2024', '-', 'Announced', '-', 'None'],
    ],
  },
  {
    year: 'FY 2025',
    rows: [
      ['P1', 'Interim', '0.73', 'Announced', '04 Feb 2025', '-', 'Announced', '14 Feb 2025', '-', 'Announced', '-', 'None'],
      ['P2', 'Interim', '0.73', 'Announced', '13 May 2025', '-', 'Announced', '23 May 2025', '-', 'Announced', '-', 'None'],
      ['P3', 'Interim', '0.73', 'Announced', '15 Aug 2025', '-', 'Announced', '25 Aug 2025', '-', 'Announced', '-', 'None'],
      ['P4', 'Final', '0.73', 'Announced', '04 Nov 2025', '-', 'Announced', '14 Nov 2025', '-', 'Announced', '-', 'None'],
    ],
  },
  {
    year: 'FY 2026',
    rows: [
      ['P1', 'Interim', '0.78', 'Announced', '03 Feb 2026', '-', 'Announced', '13 Feb 2026', '-', 'Announced', '-', 'None'],
      ['P2', 'Interim', '0.78', 'Announced', '12 May 2026', '-', 'Announced', '22 May 2026', '-', 'Announced', '-', 'None'],
      ['P3', 'Interim', '0.76', 'Forecast', '12 May 2026', '-', 'Forecast', '25 Aug 2026', '-', 'Low', '-', 'None'],
      ['P4', 'Final', '0.76', 'Forecast', '12 May 2026', '-', 'Forecast', '13 Nov 2026', '-', 'Low', '-', 'None'],
    ],
  },
  {
    year: 'FY 2027',
    rows: [
      ['P1', 'Interim', '0.82', 'Forecast', '11 Feb 2027', '-', 'Forecast', '12 Feb 2027', '-', 'Low', '-', 'None'],
      ['P2', 'Interim', '0.82', 'Forecast', '11 May 2027', '-', 'Forecast', '21 May 2027', '-', 'Low', '-', 'None'],
      ['P3', 'Interim', '0.82', 'Forecast', '11 May 2027', '-', 'Forecast', '25 Aug 2027', '-', 'Low', '-', 'None'],
      ['P4', 'Final', '0.81', 'Forecast', '11 May 2027', '-', 'Forecast', '12 Nov 2027', '-', 'Low', '-', 'None'],
    ],
  },
];

function getInitialTab() {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get('tab');

  return singleStockTabs.some((item) => item.id === tab)
    ? tab
    : singleStockTabs[0].id;
}

function getStoredLayout() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function FinancialMatrix() {
  return (
    <section className="financial-matrix-panel">
      <div className="financial-matrix-scroll">
        <table className="financial-matrix">
          <thead>
            <tr>
              <th aria-label="Metric" />
              {years.map((year) => (
                <th key={year}>{year}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {financialRows.map((row, index) =>
              row.type === 'divider' ? (
                <tr className="matrix-divider-row" key={`divider-${index}`}>
                  <td colSpan={years.length + 1} />
                </tr>
              ) : (
                <tr className={row.type ? `is-${row.type}` : undefined} key={row.label + index}>
                  <th>{row.label}</th>
                  {row.values.map((value, valueIndex) => (
                    <td key={`${row.label}-${years[valueIndex]}`}>
                      {value ? <span>{value}</span> : null}
                    </td>
                  ))}
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      <footer className="matrix-legend">
        <span><i className="legend-box header" /> Header cells</span>
        <span><i className="legend-box live" /> Live calculated</span>
        <span><i className="legend-box historical" /> Historical data</span>
        <span><i className="legend-box consensus" /> Consensus data</span>
        <span><i className="legend-box input" /> Inputs</span>
        <strong>14 periods</strong>
      </footer>
    </section>
  );
}

function StatusBadge({ value }) {
  const variant =
    value === 'Forecast'
      ? 'forecast'
      : value === 'Low'
        ? 'low'
        : value === 'None'
          ? 'none'
          : 'announced';

  return <span className={`status-badge ${variant}`}>{value}</span>;
}

function DividendTile() {
  return (
    <section className="dividend-tile-panel">
      <div className="dividend-table-scroll">
        <table className="dividend-table">
          <thead>
            <tr className="dividend-group-row">
              <th />
              <th colSpan="3">DPS Status</th>
              <th colSpan="3">DPS Announcement</th>
              <th colSpan="3">Ex Date</th>
              <th colSpan="2">AGM</th>
              <th>Actions</th>
            </tr>
            <tr>
              <th>Payment</th>
              <th>Type</th>
              <th>DI Central</th>
              <th>Status</th>
              <th>Ann Date</th>
              <th>Ann Event</th>
              <th>Event Status</th>
              <th>Ex Date</th>
              <th>Ann Event</th>
              <th>Confidence Lvl</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {dividendYears.map((group) => (
              <Fragment key={group.year}>
                <tr className="dividend-year-row" key={`${group.year}-label`}>
                  <th colSpan="13">{group.year}</th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={`${group.year}-${row[0]}`}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td className="strong-cell">{row[2]}</td>
                    <td><StatusBadge value={row[3]} /></td>
                    <td>{row[4]}</td>
                    <td>{row[5]}</td>
                    <td><StatusBadge value={row[6]} /></td>
                    <td>{row[7]}</td>
                    <td>{row[8]}</td>
                    <td><StatusBadge value={row[9]} /></td>
                    <td>{row[10]}</td>
                    <td><StatusBadge value={row[11]} /></td>
                    <td>
                      <div className="dividend-actions">
                        <button type="button" aria-label="Edit payment"><Edit3 size={17} /></button>
                        <button type="button" aria-label="Expand payment"><Expand size={17} /></button>
                        <button type="button" aria-label="Delete payment"><Trash2 size={17} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                <tr className="add-payment-row" key={`${group.year}-add`}>
                  <td colSpan="13">
                    <button type="button">
                      <Plus size={17} aria-hidden="true" />
                      Add payment
                    </button>
                  </td>
                </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function SingleStockPage() {
  const storedLayout = useMemo(getStoredLayout, []);
  const initialOrder = useMemo(() => {
    const storedOrder = storedLayout?.order ?? [];
    const knownStoredOrder = storedOrder.filter((id) => defaultOrder.includes(id));
    const missingIds = defaultOrder.filter((id) => !knownStoredOrder.includes(id));

    return [...knownStoredOrder, ...missingIds];
  }, [storedLayout]);
  const [selectedCompanyId, setSelectedCompanyId] = useState(
    singleStockCompanies[0].id
  );
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [sectionIds, setSectionIds] = useState(initialOrder);
  const [sizes, setSizes] = useState(storedLayout?.sizes ?? defaultSizes);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ order: sectionIds, sizes })
    );
  }, [sectionIds, sizes]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set('tab', activeTab);
    window.history.replaceState(null, '', `${window.location.pathname}?${params}`);
  }, [activeTab]);

  useEffect(() => {
    const handleResetView = () => {
      setSectionIds(defaultOrder);
      setSizes(defaultSizes);
    };

    window.addEventListener('octopus:reset-view', handleResetView);

    return () => window.removeEventListener('octopus:reset-view', handleResetView);
  }, []);

  const tableById = useMemo(
    () => Object.fromEntries(singleStockTables.map((table) => [table.id, table])),
    []
  );
  const selectedCompany = useMemo(
    () =>
      singleStockCompanies.find((company) => company.id === selectedCompanyId) ??
      singleStockCompanies[0],
    [selectedCompanyId]
  );

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) {
      return;
    }

    setSectionIds((current) => {
      const oldIndex = current.indexOf(active.id);
      const newIndex = current.indexOf(over.id);

      return arrayMove(current, oldIndex, newIndex);
    });
  };

  const handleResizeStart = (event, sectionId) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);

    const startX = event.clientX;
    const startY = event.clientY;
    const startSize = sizes[sectionId] ?? defaultSizes[sectionId];

    const handlePointerMove = (moveEvent) => {
      const nextWidth = Math.max(380, startSize.width + moveEvent.clientX - startX);
      const nextHeight = Math.max(260, startSize.height + moveEvent.clientY - startY);

      setSizes((current) => ({
        ...current,
        [sectionId]: { width: nextWidth, height: nextHeight },
      }));
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  return (
    <section className="stock-page">
      <section className="company-filter-panel">
        <div className="company-select-group">
          <label htmlFor="single-stock-company">Company</label>
          <select
            id="single-stock-company"
            value={selectedCompanyId}
            onChange={(event) => setSelectedCompanyId(event.target.value)}
          >
            {singleStockCompanies.map((company) => (
              <option value={company.id} key={company.id}>
                {company.name}
              </option>
            ))}
          </select>
        </div>

        <div className="company-summary">
          <div>
            <span>Company name</span>
            <strong>{selectedCompany.name}</strong>
          </div>
          <div>
            <span>Ticker</span>
            <strong>{selectedCompany.ticker}</strong>
          </div>
          <div>
            <span>ISIN</span>
            <strong>{selectedCompany.isin}</strong>
          </div>
          <div>
            <span>Analyst</span>
            <strong>{selectedCompany.analyst}</strong>
          </div>
        </div>
      </section>

      <section className="single-stock-tabs" aria-label="Single stock sections">
        {singleStockTabs.map((tab) => (
          <button
            className="single-stock-tab"
            type="button"
            aria-pressed={activeTab === tab.id}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </section>

      {activeTab === 'fundamental-tile' ? <FinancialMatrix /> : null}
      {activeTab === 'dividend-tile' ? <DividendTile /> : null}

      {activeTab === 'research' ? (
        <DndContext
          collisionDetection={closestCenter}
          sensors={sensors}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={sectionIds} strategy={rectSortingStrategy}>
            <div className="table-workspace">
              {sectionIds.map((sectionId) => (
                <ResizableSortableTable
                  key={sectionId}
                  section={tableById[sectionId]}
                  size={sizes[sectionId] ?? defaultSizes[sectionId]}
                  onResizeStart={handleResizeStart}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      ) : null}

      {activeTab !== 'fundamental-tile' &&
      activeTab !== 'dividend-tile' &&
      activeTab !== 'research' ? (
        <section className="tab-placeholder-panel">
          <p className="panel-label">Section</p>
          <h2>{singleStockTabs.find((tab) => tab.id === activeTab)?.label}</h2>
        </section>
      ) : null}
    </section>
  );
}

export default SingleStockPage;
