import { useState } from 'react';
import { Calendar, Download, RefreshCw } from 'lucide-react';

const stoxxTabs = [
  { id: 'composition', label: 'Composition' },
  { id: 'dips', label: 'DIPS' },
];
const compositionRows = [
  ['Jan 02, 2024', 'BE0974293251', 'ABI', '709,901,458', '1,737,197,146', '51.54%', '895,351,409', '1.2612', '58.7700', '52,619,880', '0.0564', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'DE000A1EWWW0', 'Adidas', '709,901,458', '180,000,000', '92.38%', '166,284,000', '0.2342', '182.2200', '30,300,090', '0.0762', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'NL0012969182', 'Adyen', '709,901,458', '31,020,013', '92.27%', '28,622,166', '0.0403', '1,159.2000', '33,178,822', '0.0773', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'NL0011794037', 'Ahold', '709,901,458', '960,752,804', '100.00%', '960,752,804', '1.3534', '26.6150', '25,570,435', '0.0000', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'NL0000235190', 'Airbus', '709,901,458', '790,459,434', '74.21%', '586,599,946', '0.8263', '141.2800', '82,874,641', '0.0006', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'FR0000120073', 'Air Liquide', '709,901,458', '523,743,727', '100.00%', '523,743,727', '0.7378', '174.9000', '91,602,772', '0.0000', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'DE0008404005', 'Allianz', '709,901,458', '403,313,996', '100.00%', '403,313,996', '0.5681', '244.9500', '98,791,712', '0.0000', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'NL0010273215', 'ASML', '709,901,458', '403,138,393', '100.00%', '403,138,393', '0.5679', '664.3000', '267,804,430', '0.0000', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'FR0000120628', 'AXA', '709,901,458', '2,267,700,472', '84.10%', '1,907,136,097', '2.6865', '29.7200', '56,680,680', '0.0026', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'DE000BASF111', 'BASF', '709,901,458', '892,522,164', '100.00%', '892,522,164', '1.2572', '49.0700', '43,796,060', '0.0000', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'DE000BAY0017', 'Bayer', '709,901,458', '982,424,082', '100.00%', '982,424,082', '1.3839', '34.3250', '33,721,756', '-0.0162', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'ES0113211835', 'BBVA', '709,901,458', '5,965,473,005', '100.00%', '5,965,473,005', '8.4032', '8.4260', '50,265,030', '-0.0023', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'DE0005190003', 'BMW', '709,901,458', '579,795,667', '51.44%', '298,246,891', '0.4201', '101.7800', '30,355,502', '-0.0070', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'FR0000131104', 'BNP', '709,901,458', '1,147,477,409', '94.49%', '1,084,251,404', '1.5273', '63.3600', '68,698,441', '0.0000', '-', '-', 'Cutoff: Oct 01, 2025'],
  ['Jan 02, 2024', 'FR0000120644', 'Danone', '709,901,458', '677,773,128', '94.65%', '641,512,266', '0.9037', '59.5700', '38,214,890', '0.0000', '-', '-', 'Cutoff: Oct 01, 2025'],
];
const dipsRows = [
  ['31/12/25', 'Total', 'FR0000120271', 'CASH DIVIDEND', '2,206,585,543', '100.00%', '2,206,585,543', '3.044911', '1.0000', '724,679,892', 'L: 0.8500\nC: 0.8500\nU: 0.8500', 'L: 2.5882\nC: 2.5882\nU: 2.5882', 'L: 2.5882\nC: 2.5882\nU: 2.5882', 'L: 0.0000\nC: 0.0000\nU: 0.0000'],
  ['07/01/26', 'ING', 'NL0011821202', 'SPECIAL CASH DIVIDEND', '3,021,542,868', '100.00%', '3,021,542,868', '4.169915', '1.0000', '724,605,420', 'L: 0.1720\nC: 0.1720\nU: 0.1720', 'L: 0.7172\nC: 0.7172\nU: 0.7172', 'L: 3.3054\nC: 3.3054\nU: 3.3054', 'L: 0.0000\nC: 0.0000\nU: 0.0000'],
  ['12/01/26', 'Iberdrola', 'ES0144580Y14', 'CASH DIVIDEND', '6,681,227,377', '91.72%', '6,128,021,750', '8.457047', '1.0000', '724,605,420', 'L: 0.2530\nC: 0.2530\nU: 0.2530', 'L: 2.1396\nC: 2.1396\nU: 2.1396', 'L: 5.4450\nC: 5.4450\nU: 5.4450', 'L: 0.0000\nC: 0.0000\nU: 0.0000'],
  ['19/01/26', 'Enel', 'IT0003128367', 'CASH DIVIDEND', '10,166,679,946', '76.41%', '7,768,360,147', '10.720814', '1.0000', '724,605,420', 'L: 0.2300\nC: 0.2300\nU: 0.2300', 'L: 2.4658\nC: 2.4658\nU: 2.4658', 'L: 7.9108\nC: 7.9108\nU: 7.9108', 'L: 0.0000\nC: 0.0000\nU: 0.0000'],
  ['09/02/26', 'ASML', 'NL0010273215', 'CASH DIVIDEND', '388,147,674', '100.00%', '388,147,674', '0.535668', '1.0000', '724,605,420', 'L: 1.6000\nC: 1.6000\nU: 1.6000', 'L: 0.8571\nC: 0.8571\nU: 0.8571', 'L: 8.7679\nC: 8.7679\nU: 8.7679', 'L: 0.0000\nC: 0.0000\nU: 0.0000'],
  ['13/02/26', 'Siemens', 'DE0007236101', 'CASH DIVIDEND', '800,000,000', '94.00%', '752,000,000', '1.037806', '1.0000', '724,605,420', 'L: 5.3500\nC: 5.3500\nU: 5.3500', 'L: 5.5523\nC: 5.5523\nU: 5.5523', 'L: 14.3202\nC: 14.3202\nU: 14.3202', 'L: 0.0000\nC: 0.0000\nU: 0.0000'],
  ['16/02/26', 'Hermes', 'FR0000052292', 'CASH DIVIDEND', '105,569,412', '33.27%', '35,122,943', '0.048472', '1.0000', '724,605,420', 'L: 5.0000\nC: 5.0000\nU: 5.0000', 'L: 0.2424\nC: 0.2424\nU: 0.2424', 'L: 14.5625\nC: 14.5625\nU: 14.5625', 'L: 0.0000\nC: 0.0000\nU: 0.0000'],
  ['20/02/26', 'Infineon', 'DE0006231004', 'CASH DIVIDEND', '1,305,921,137', '100.00%', '1,305,921,137', '1.802251', '1.0000', '724,605,420', 'L: 0.3500\nC: 0.3500\nU: 0.3500', 'L: 0.6308\nC: 0.6308\nU: 0.6308', 'L: 15.1933\nC: 15.1933\nU: 15.1933', 'L: 0.0000\nC: 0.0000\nU: 0.0000'],
];

function CompositionView() {
  const columns = [
    'Date',
    'ISIN',
    'Instrument Name',
    'Index Divisor',
    'Shares',
    'Free Float',
    'Free Float Shares',
    'SPI',
    'Close Price',
    'Free Float MCap',
    'Prelim FF Deviation',
    'CA Forecasts',
    'Corporate Actions',
    'Review Calendar',
  ];

  return (
    <section className="composition-page">
      <section className="composition-filter-panel">
        <label>
          <span>Index Symbol</span>
          <select defaultValue="sx5e">
            <option value="sx5e">EURO STOXX 50 (SX5E)</option>
            <option value="sx7e">EURO STOXX Banks (SX7E)</option>
            <option value="sd3e">EURO STOXX Select Dividend (SD3E)</option>
          </select>
        </label>
        <label>
          <span>Start Date</span>
          <div className="date-input-shell">
            <Calendar size={16} aria-hidden="true" />
            <input defaultValue="January 1st, 2024" />
          </div>
        </label>
        <label>
          <span>End Date</span>
          <div className="date-input-shell">
            <Calendar size={16} aria-hidden="true" />
            <input placeholder="Select end date" />
          </div>
        </label>
        <label>
          <span>ISIN</span>
          <input placeholder="Enter ISIN..." />
        </label>
        <label>
          <span>Company Name</span>
          <input placeholder="Enter company name..." />
        </label>

        <div className="composition-filter-actions">
          <button className="primary-button" type="button">Apply Filters</button>
          <button className="secondary-button" type="button">Reset</button>
        </div>
      </section>

      <div className="composition-actions">
        <button className="secondary-button" type="button">
          <Download size={17} aria-hidden="true" />
          Export CSV
        </button>
        <button className="secondary-button" type="button">
          <RefreshCw size={17} aria-hidden="true" />
          Refresh
        </button>
      </div>

      <section className="composition-table-panel">
        <div className="composition-table-scroll">
          <table className="composition-table">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compositionRows.map((row) => (
                <tr key={`${row[1]}-${row[2]}`}>
                  {row.map((cell) => (
                    <td key={`${row[1]}-${cell}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}

function DipsView() {
  const columns = [
    'Ex-Date',
    'Company',
    'ISIN',
    'Type',
    'Shares',
    'Free Float',
    'FF Shares',
    'SPI',
    'Cap Factor',
    'Divisor',
    'Amount (Lower/Central/Upper)',
    'Dividend Points (L/C/U)',
    'Cumulative (L/C/U)',
    'Difference (L/C/U)',
  ];

  return (
    <section className="composition-page">
      <section className="composition-filter-panel dips-filter-panel">
        <label>
          <span>Year</span>
          <select defaultValue="z6">
            <option value="z6">Z6 (2026)</option>
            <option value="z7">Z7 (2027)</option>
            <option value="z8">Z8 (2028)</option>
          </select>
        </label>
        <label>
          <span>Index Symbol</span>
          <select defaultValue="sx5e">
            <option value="sx5e">EURO STOXX 50 (SX5E)</option>
            <option value="sx7e">EURO STOXX Banks (SX7E)</option>
          </select>
        </label>

        <div className="composition-filter-actions">
          <button className="primary-button" type="button">Apply Filters</button>
          <button className="secondary-button" type="button">Reset</button>
        </div>
      </section>

      <div className="composition-actions">
        <button className="secondary-button" type="button">
          <Download size={17} aria-hidden="true" />
          Export CSV
        </button>
        <button className="secondary-button" type="button">
          <RefreshCw size={17} aria-hidden="true" />
          Refresh
        </button>
      </div>

      <section className="composition-table-panel">
        <div className="composition-table-scroll">
          <table className="composition-table dips-table">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dipsRows.map((row) => (
                <tr key={`${row[0]}-${row[1]}`}>
                  {row.map((cell) => (
                    <td key={`${row[0]}-${row[1]}-${cell}`}>
                      {String(cell).includes('\n')
                        ? String(cell).split('\n').map((line) => <span key={line}>{line}</span>)
                        : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}

function StoxxPage() {
  const [activeTab, setActiveTab] = useState(stoxxTabs[0].id);

  return (
    <section className="stock-page">
      <section className="single-stock-tabs" aria-label="STOXX sections">
        {stoxxTabs.map((tab) => (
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

      {activeTab === 'composition' ? <CompositionView /> : null}

      {activeTab === 'dips' ? <DipsView /> : null}
    </section>
  );
}

export default StoxxPage;
