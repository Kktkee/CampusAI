export default function FoodCard({ food }) {
  return (
    <div className="border rounded p-4 shadow bg-white">
      <h2 className="text-lg font-bold">
        {food.name} — ₹{food.price}
      </h2>

      <p className="text-sm text-gray-600 capitalize">
        {food.type}
      </p>

      <p className="mt-2">{food.description}</p>

      {food.reason && (
        <p className="mt-2 text-green-600 text-sm">
          ✔ {food.reason}
        </p>
      )}
    </div>
  );
}