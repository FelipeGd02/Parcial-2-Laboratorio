import { Link } from 'react-router-dom';
import { ReservationCard } from '../components/ReservationCard';
import { useAppContext } from '../context/AppContext';

export function ReservationsPage() {
  const { state, summary } = useAppContext();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);

  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Reservas y Resumen</h1>
        <p className="page__subtitle">Gestiona tus reservas activas</p>
      </div>

      {/* Tarjetas de resumen */}
      <div className="summary-grid">
        <div className="summary-card summary-card--blue">
          <div className="summary-card__icon"></div>
          <div className="summary-card__info">
            <span className="summary-card__value">{summary.totalSpaces}</span>
            <span className="summary-card__label">Total de espacios</span>
          </div>
        </div>
        <div className="summary-card summary-card--green">
          <div className="summary-card__icon"></div>
          <div className="summary-card__info">
            <span className="summary-card__value">{summary.availableSpaces}</span>
            <span className="summary-card__label">Espacios disponibles</span>
          </div>
        </div>
        <div className="summary-card summary-card--orange">
          <div className="summary-card__icon"></div>
          <div className="summary-card__info">
            <span className="summary-card__value">{summary.activeReservations}</span>
            <span className="summary-card__label">Reservas activas</span>
          </div>
        </div>
        <div className="summary-card summary-card--purple">
          <div className="summary-card__icon"></div>
          <div className="summary-card__info">
            <span className="summary-card__value summary-card__value--sm">
              {formatPrice(summary.totalRevenue)}
            </span>
            <span className="summary-card__label">Ingreso total generado</span>
          </div>
        </div>
      </div>

      {/* Lista de reservas */}
      <h2 className="section-title">Reservas activas</h2>

      {state.reservations.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon"></span>
          <p className="empty-state__text">No tienes reservas activas.</p>
          <Link to="/" className="btn btn--primary" style={{ marginTop: '1rem' }}>
            Ver espacios disponibles
          </Link>
        </div>
      ) : (
        <div className="reservations-list">
          {state.reservations.map((reservation) => (
            <ReservationCard key={reservation.id} reservation={reservation} />
          ))}
        </div>
      )}
    </div>
  );
}
