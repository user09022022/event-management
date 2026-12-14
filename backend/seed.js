require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/csis3380_events";

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  organizer: { type: String, required: true, trim: true },
  capacity: { type: Number, required: true, min: 1 },
  ticketPrice: { type: Number, required: true, min: 0 }
});

const Event = mongoose.model('Event', eventSchema, 'events');

const events = [
  {
    title: "AI & Machine Learning Summit",
    organizer: "CSIS Tech Society",
    capacity: 250,
    ticketPrice: 49.99
  },
  {
    title: "Full Stack Web Development Workshop",
    organizer: "Developer Community",
    capacity: 100,
    ticketPrice: 20.0
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    await Event.insertMany(events);
    console.log('Events seeded successfully');
  } catch (err) {
    console.error(err.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();