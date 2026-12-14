import { useState } from 'react';

function EventCard({ event, onUpdate, onDelete }) {
  const [price, setPrice] = useState(Number(event.ticketPrice).toFixed(2));
  const [saving, setSaving] = useState(false);

  // Save the new ticket price to MongoDB.
  async function handleSave(e) {
    e.preventDefault();
    if (price === '' || !Number.isFinite(Number(price)) || Number(price) < 0) return;
    setSaving(true);
    try {
      await onUpdate(event._id, Number(price));
      setPrice(Number(price).toFixed(2));
    } catch (err) {
      window.alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setSaving(true);
    try {
      await onDelete(event._id);
    } catch (err) {
      window.alert(err.message);
      setSaving(false);
    }
  }

  return (
    <div className="col">
      <div className="card h-100 shadow-sm event-card">
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title text-dark fw-bold mb-2">{event.title}</h5>
            <p className="card-text text-muted mb-1"><strong>Organizer:</strong> {event.organizer}</p>
            <p className="card-text text-muted mb-1"><strong>Capacity:</strong> {Number(event.capacity).toLocaleString()} seats</p>
            <form className="mb-3" onSubmit={handleSave}>
              <label className="form-label fw-semibold small text-uppercase text-secondary mb-1" htmlFor={`ticket-price-${event._id}`}>Ticket Price</label>
              <div className="input-group input-group-sm">
                <span className="input-group-text">$</span>
                <input id={`ticket-price-${event._id}`} type="number" className="form-control" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required disabled={saving} />
                <button type="submit" className="btn btn-outline-primary" disabled={saving}>Save</button>
              </div>
            </form>
          </div>
          <button type="button" className="btn btn-outline-danger btn-sm w-100 fw-semibold" onClick={handleDelete} disabled={saving}>Cancel Event</button>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
