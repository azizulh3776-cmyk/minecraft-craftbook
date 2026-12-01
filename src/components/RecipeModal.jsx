import CraftingGrid from "./CraftingGrid";

export default function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 p-6 shadow-2xl">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {recipe.output.name}
            </h2>

            <p className="text-sm text-slate-400">
              {recipe.category}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg bg-slate-700 px-3 py-1 text-white hover:bg-slate-600"
          >
            Close
          </button>
        </div>

        <CraftingGrid recipe={recipe} />

        <div className="mt-4 rounded-xl border border-slate-700 bg-slate-800 p-4">
          <h3 className="mb-2 font-semibold text-emerald-400">
            Ingredients
          </h3>

          <ul className="space-y-2">
            {recipe.ingredients.map((ingredient) => (
              <li
                key={ingredient.id}
                className="flex items-center gap-3"
              >
                <img
                  src={ingredient.image}
                  alt={ingredient.name}
                  className="h-8 w-8"
                />

                <span className="text-white">
                  {ingredient.count} × {ingredient.name}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 rounded-xl border border-emerald-600 bg-emerald-900/30 p-4">
          <h3 className="mb-2 font-semibold text-emerald-400">
            Output
          </h3>

          <div className="flex items-center gap-3">
            <img
              src={recipe.output.image}
              alt={recipe.output.name}
              className="h-10 w-10"
            />

            <span className="text-white">
              {recipe.output.count} × {recipe.output.name}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}