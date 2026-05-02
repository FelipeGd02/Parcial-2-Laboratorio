import { useState } from 'react';
import type { WorkSpace } from '../types';
import { useAppContext } from '../context/AppContext';

interface SpaceCardProps {
  space: WorkSpace;
}

const typeLabels: Record<WorkSpace['type'], string> = {
  'meeting room': 'Sala de Reunión',
  'private office': 'Oficina Privada',
  'shared desk': 'Escritorio Compartido',
  'creative room': 'Espacio Creativo',
};

const typeColors: Record<WorkSpace['type'], string> = {
  'meeting room': 'badge-meeting',
  'private office': 'badge-office',
  'shared desk': 'badge-desk',
  'creative room': 'badge-creative',
};

export function SpaceCard({ space }: SpaceCardProps) {
  const { reserveSpace } = useAppContext();
  const [hours, setHours] = useState(1);
  const [showForm, setShowForm] = useState(false);

  const handleReserve = () => {
    reserveSpace(space.id, hours);
    setShowForm(false);
    setHours(1);
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);

  return (
    <div className={`space-card ${!space.available ? 'space-card--unavailable' : ''}`}>
      <div className="space-card__header">
        <span className={`badge ${typeColors[space.type]}`}>{typeLabels[space.type]}</span>
        <span className={`availability-dot ${space.available ? 'available' : 'unavailable'}`}>
          {space.available ? 'Disponible' : 'No disponible'}
        </span>
      </div>

      <h3 className="space-card__name">{space.name}</h3>

      <div className="space-card__details">
        <div className="detail-row">
          <span>Ubicación:</span>
          <span>{space.location}</span>
        </div>
        <div className="detail-row">
          <span>Capacidad:</span>
          <span>{space.capacity} {space.capacity === 1 ? 'persona' : 'personas'}</span>
        </div>
        <div className="detail-row">
          <span>Precio:</span>
          <span>{formatPrice(space.pricePerHour)} / hora</span>
        </div>
      </div>

      {space.available && (
        <div className="space-card__actions">
          {!showForm ? (
            <button className="btn btn--primary" onClick={() => setShowForm(true)}>
              Reservar espacio
            </button>
          ) : (
            <div className="reserve-form">
              <label className="reserve-form__label">
                Horas a reservar:
                <input
                  type="number"
                  min={1}
                  max={24}
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="reserve-form__input"
                />
              </label>
              <p className="reserve-form__total">
                Total: <strong>{formatPrice(hours * space.pricePerHour)}</strong>
              </p>
              <div className="reserve-form__buttons">
                <button className="btn btn--primary" onClick={handleReserve}>
                  Confirmar
                </button>
                <button className="btn btn--ghost" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
