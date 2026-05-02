import { useAppContext } from '../context/AppContext';
import type { Filters } from '../types';

export function FilterBar() {
  const { state, setFilterType, setFilterAvailability, resetFilters } = useAppContext();
  const { filters } = state;

  const types: Array<{ value: Filters['type']; label: string }> = [
    { value: 'all', label: 'Todos los tipos' },
    { value: 'meeting room', label: 'Sala de Reunión' },
    { value: 'private office', label: 'Oficina Privada' },
    { value: 'shared desk', label: 'Escritorio Compartido' },
    { value: 'creative room', label: 'Espacio Creativo' },
  ];

  const availabilities: Array<{ value: Filters['availability']; label: string }> = [
    { value: 'all', label: 'Todos' },
    { value: 'available', label: 'Disponibles' },
    { value: 'unavailable', label: 'No disponibles' },
  ];

  const hasActiveFilters = filters.type !== 'all' || filters.availability !== 'all';

  return (
    <div className="filter-bar">
      <div className="filter-bar__group">
        <label className="filter-bar__label">Tipo de espacio</label>
        <select
          className="filter-bar__select"
          value={filters.type}
          onChange={(e) => setFilterType(e.target.value as Filters['type'])}
        >
          {types.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      <div className="filter-bar__group">
        <label className="filter-bar__label">Disponibilidad</label>
        <select
          className="filter-bar__select"
          value={filters.availability}
          onChange={(e) => setFilterAvailability(e.target.value as Filters['availability'])}
        >
          {availabilities.map((a) => (
            <option key={a.value} value={a.value}>{a.label}</option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button className="btn btn--ghost filter-bar__reset" onClick={resetFilters}>
          ✕ Limpiar filtros
        </button>
      )}
    </div>
  );
}
