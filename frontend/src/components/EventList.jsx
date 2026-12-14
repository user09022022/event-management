import EventCard from './EventCard';

function EventList({ events, onUpdate, onDelete }) {
  return (
    <section className="col-lg-8">
      <h4 className="mb-3 fw-bold text-dark">Active Events Collection</h4>
      {events.length === 0 ? (
        <div className="alert alert-info text-center p-4">
          <strong>No active events.</strong> Use the form to add a new event.
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {events.map(event => (
            <EventCard key={event._id} event={event} onUpdate={onUpdate} onDelete={onDelete} />
          ))}
        </div>
      )}
    </section>
  );
}

export default EventList;
