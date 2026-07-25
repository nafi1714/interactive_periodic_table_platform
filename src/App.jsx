import { useState, useMemo, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Hero from './components/layout/Hero';
import Footer from './components/layout/Footer';
import StatsBar from './components/table/StatsBar';
import FilterBar from './components/table/FilterBar';
import PeriodicTableGrid from './components/table/PeriodicTableGrid';
import ElementModal from './components/element/ElementModal';
import CompareView from './components/compare/CompareView';
import DashboardView from './components/dashboard/DashboardView';
import { useLearnerData } from './hooks/useLearnerData';
import { matchesSearch } from './utils/elementHelpers';
import elementsData from './data/elements.json';

export default function App() {
  const [view, setView] = useState('table');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [filters, setFilters] = useState({ group: null, period: null, phase: null });
  const [selectedElement, setSelectedElement] = useState(null);

  const { favorites, toggleFavorite, isFavorite, notes, setNote, history, recordView, exploredCount } =
    useLearnerData();

  const matchSet = useMemo(() => {
    const hasActiveFilter = query || activeCategory || filters.group || filters.period || filters.phase;
    if (!hasActiveFilter) return null; // null = no dimming, show everything at full opacity
    const set = new Set();
    elementsData.forEach((el) => {
      const passesSearch = matchesSearch(el, query);
      const passesCategory = !activeCategory || el.category === activeCategory;
      const passesGroup = !filters.group || el.group === filters.group;
      const passesPeriod = !filters.period || el.period === filters.period;
      const passesPhase = !filters.phase || el.phase === filters.phase;
      if (passesSearch && passesCategory && passesGroup && passesPeriod && passesPhase) {
        set.add(el.number);
      }
    });
    return set;
  }, [query, activeCategory, filters]);

  const categoryCount = useMemo(() => new Set(elementsData.map((e) => e.category)).size, []);

  const handleSelect = useCallback(
    (el) => {
      setSelectedElement(el);
      recordView(el.number);
    },
    [recordView]
  );

  return (
    <div className="min-h-screen bg-void-950">
      <Navbar view={view} setView={setView} />

      {view === 'table' && (
        <>
          <Hero
            query={query}
            setQuery={setQuery}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            elementCount={elementsData.length}
          />
          <StatsBar
            totalElements={elementsData.length}
            exploredCount={exploredCount}
            favoritesCount={favorites.length}
            categoryCount={categoryCount}
          />
          <FilterBar
            filters={filters}
            setFilters={setFilters}
            resultCount={matchSet ? matchSet.size : elementsData.length}
            totalCount={elementsData.length}
          />
          <PeriodicTableGrid
            elements={elementsData}
            matchSet={matchSet}
            onSelect={handleSelect}
            isFavorite={isFavorite}
          />
        </>
      )}

      {view === 'compare' && <CompareView elements={elementsData} />}

      {view === 'dashboard' && (
        <DashboardView
          elements={elementsData}
          favorites={favorites}
          notes={notes}
          history={history}
          exploredCount={exploredCount}
          onSelect={handleSelect}
        />
      )}

      <Footer />

      <AnimatePresence>
        {selectedElement && (
          <ElementModal
            key="element-modal"
            element={selectedElement}
            elements={elementsData}
            onClose={() => setSelectedElement(null)}
            onNavigate={handleSelect}
            isFavorite={isFavorite(selectedElement.number)}
            toggleFavorite={toggleFavorite}
            note={notes[selectedElement.number]}
            setNote={setNote}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
