import type { Reservation } from '../types';
import { useAppContext } from '../context/AppContext';

interface ReservationCardProps {
  reservation: Reservation;
}

const typeLabels: Record<Reservation['spaceType'], string> = {
  'meeting room': 'Sala de Reunión',
  'private office': 'Oficina Privada',
  'shared desk': 'Escritorio Compartido',
  'creative room': 'Espacio Creativo',
};

export function ReservationCard({ reservation }: ReservationCardProps) {
  const { cancelReservation } = useAppContext();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);

  return (
    <div className="reservation-card">
      <div className="reservation-card__header">
        <div>
          <h3 className="reservation-card__name">{reservation.spaceName}</h3>
          <span className="reservation-card__type">{typeLabels[reservation.spaceType]}</span>
        </div>
        <button
          className="btn btn--danger"
          onClick={() => cancelReservation(reservation.id)}
        >
          Cancelar reserva
        </button>
      </div>

      <div className="reservation-card__details">
        <div className="detail-row">
          <span>Ubicación:</span>
          <span>{reservation.location}</span>
        </div>
        <div className="detail-row">
          <span>Horas:</span>
          <span>{reservation.hours} {reservation.hours === 1 ? 'hora' : 'horas'}</span>
        </div>
        <div className="detail-row">
          <span>Precio:</span>
          <span>{formatPrice(reservation.pricePerHour)} / hora</span>
        </div>
        <div className="detail-row">
          <span>Fecha:</span>
          <span>{reservation.createdAt}</span>
        </div>
      </div>

      <div className="reservation-card__total">
        Total: <strong>{formatPrice(reservation.total)}</strong>
      </div>
    </div>
  );
}
