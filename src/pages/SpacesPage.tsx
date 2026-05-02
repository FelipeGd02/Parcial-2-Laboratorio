import { FilterBar } from '../components/FilterBar';
import { SpaceCard } from '../components/SpaceCard';
import { useAppContext } from '../context/AppContext';

export function SpacesPage() {
  const { filteredSpaces, state } = useAppContext();

  const hasFilters = state.filters.type !== 'all' || state.filters.availability !== 'all';

  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Espacios de Trabajo</h1>
        <p className="page__subtitle">
          Encuentra y reserva el espacio perfecto para tu equipo
        </p>
      </div>

      <FilterBar />

      {filteredSpaces.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon"></span>
          <p className="empty-state__text">
            {hasFilters
              ? 'No hay espacios que coincidan con los filtros aplicados.'
              : 'No hay espacios disponibles.'}
          </p>
        </div>
      ) : (
        <>
          <p className="results-count">
            Mostrando {filteredSpaces.length} de {state.spaces.length} espacios
          </p>
          <div className="spaces-grid">
            {filteredSpaces.map((space) => (
              <SpaceCard key={space.id} space={space} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
