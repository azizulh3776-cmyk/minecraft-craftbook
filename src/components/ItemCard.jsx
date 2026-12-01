export default function ItemCard({ recipe, onClick }) {
  return (
    <button
      onClick={() => onClick(recipe)}
      className="group w-full rounded-xl border border-slate-700 bg-slate-800 p-4 transition hover:border-emerald-500 hover:bg-slate-700"
    >
      <img
        src={recipe.output.image}
        alt={recipe.output.name}
        className="mx-auto h-16 w-16 object-contain"
      />

      <h3 className="mt-3 text-center font-semibold text-white">
        {recipe.output.name}
      </h3>

      <p className="mt-1 text-center text-xs text-slate-400">
        {recipe.category}
      </p>
    </button>
  );
}