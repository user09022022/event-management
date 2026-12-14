import { useState } from 'react';

function AddEventForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [organizer, setOrganizer] = useState('');
  const [capacity, setCapacity] = useState('');
  const [ticketPrice, setTicketPrice] = useState('');
  const [saving, setSaving] = useState(false);

  // Validate the form and clear it only after the event is saved.
  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !organizer.trim() || capacity === '' || ticketPrice === '' ||
        !Number.isFinite(Number(capacity)) || Number(capacity) < 1 ||
        !Number.isFinite(Number(ticketPrice)) || Number(ticketPrice) < 0) {
      window.alert('Please fill in all fields with valid values.');
      return;
    }
    setSaving(true);
    try {
      await onAdd({ title: title.trim(), organizer: organizer.trim(), capacity: Number(capacity), ticketPrice: Number(ticketPrice) });
      setTitle('');
      setOrganizer('');
      setCapacity('');
      setTicketPrice('');
    } catch (err) {
      window.alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="col-lg-4">
      <div className="card shadow-sm p-4 form-container">
        <h4 className="mb-3 text-primary fw-bold">Add New Event</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="event-title" className="form-label fw-semibold">Event Title</label>
            <input id="event-title" type="text" className="form-control" placeholder="e.g. Cloud Computing Forum" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label htmlFor="event-organizer" className="form-label fw-semibold">Organizer</label>
            <input id="event-organizer" type="text" className="form-control" placeholder="e.g. CSIS Department" value={organizer} onChange={e => setOrganizer(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label htmlFor="event-capacity" className="form-label fw-semibold">Capacity (Seats)</label>
            <input id="event-capacity" type="number" className="form-control" placeholder="e.g. 150" min="1" value={capacity} onChange={e => setCapacity(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label htmlFor="event-ticket-price" className="form-label fw-semibold">Ticket Price ($)</label>
            <input id="event-ticket-price" type="number" className="form-control" placeholder="e.g. 29.99" min="0" step="0.01" value={ticketPrice} onChange={e => setTicketPrice(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary w-100 fw-bold py-2" disabled={saving}>+ Create Event</button>
        </form>
      </div>
    </section>
  );
}

export default AddEventForm;
