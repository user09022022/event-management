import { useState, useEffect } from 'react';
import Header from './components/Header';
import Metrics from './components/Metrics';
import AddEventForm from './components/AddEventForm';
import EventList from './components/EventList';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api/events';

// Read the JSON response and report API errors.
async function readResponse(response) {
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || 'Request failed.');
  return data;
}

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load events from the backend on initial render.
  useEffect(() => {
    async function loadEvents() {
      try {
        const response = await fetch(API_URL);
        setEvents(await readResponse(response));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  async function addEvent(event) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });
    const created = await readResponse(response);
    setEvents(previous => [...previous, created]);
  }

  async function updatePrice(id, ticketPrice) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ticketPrice })
    });
    const updated = await readResponse(response);
    setEvents(previous => previous.map(event => event._id === id ? updated : event));
  }

  async function deleteEvent(id) {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    await readResponse(response);
    setEvents(previous => previous.filter(event => event._id !== id));
  }

  // Calculate metrics directly from events state.
  const totalCapacity = events.reduce((sum, event) => sum + Number(event.capacity), 0);
  const totalRevenue = events.reduce((sum, event) => sum + Number(event.capacity) * Number(event.ticketPrice), 0);

  return (
    <div className="container py-4">
      <header className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3 border-bottom gap-3">
        <Header />
        <Metrics totalCapacity={totalCapacity} totalRevenue={totalRevenue} />
      </header>
      {loading ? <p>Loading events...</p> : error ? <div className="alert alert-danger">{error}</div> : (
        <main className="row g-4">
          <AddEventForm onAdd={addEvent} />
          <EventList events={events} onUpdate={updatePrice} onDelete={deleteEvent} />
        </main>
      )}
    </div>
  );
}

export default App;
