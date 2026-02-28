export default function EventCard({ event }) {
  return (
    <div className="border rounded p-4 shadow bg-white">
      <h2 className="text-lg font-bold">{event.title}</h2>

      <p className="text-sm text-blue-600">
        {event.category}
      </p>

      <p className="mt-2">{event.description}</p>

      <p className="text-sm mt-2">
        ⏱ {event.time_required} mins
      </p>
    </div>
  );
}