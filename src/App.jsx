import { useMemo, useState } from 'react';
import AppLayout from './components/layout/AppLayout.jsx';
import {
  flattenPages,
  getFirstPageId,
  navItems,
} from './data/navigation.js';
import EmptyPage from './pages/EmptyPage.jsx';
import SingleStockPage from './pages/SingleStockPage.jsx';
import StoxxPage from './pages/StoxxPage.jsx';

const allPages = flattenPages(navItems);
const initialPageId = getFirstPageId(navItems);
const pages = {
  'single-stock': SingleStockPage,
  stoxx: StoxxPage,
};

function App() {
  const [activePage, setActivePage] = useState(initialPageId);

  const currentPage = useMemo(
    () => allPages.find((item) => item.id === activePage) ?? allPages[0],
    [activePage]
  );
  const ActivePage = pages[activePage] ?? EmptyPage;

  return (
    <AppLayout
      activePage={activePage}
      currentPage={currentPage}
      navItems={navItems}
      onPageChange={setActivePage}
    >
      <ActivePage title={currentPage.label} />
    </AppLayout>
  );
}

export default App;
