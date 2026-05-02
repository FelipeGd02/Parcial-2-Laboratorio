import { useAppContext } from '../context/AppContext';

export function SummaryBar() {
  const { summary } = useAppContext();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);

  const stats = [
    { label: 'Total espacios', value: summary.totalSpaces },
    { label: 'Disponibles', value: summary.availableSpaces },
    { label: 'Reservas activas', value: summary.activeReservations },
    { label: 'Ingresos totales', value: formatPrice(summary.totalRevenue) },
  ];

  return (
    <div className="summary-bar">
      {stats.map((stat) => (
        <div key={stat.label} className="summary-bar__item">
          <p className="summary-bar__value">{stat.value}</p>
          <p className="summary-bar__label">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
