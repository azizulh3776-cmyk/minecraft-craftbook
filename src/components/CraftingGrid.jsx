export default function CraftingGrid({ recipe }) {
  if (recipe.type === "shapeless") {
    return (
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">
        <p className="mb-3 font-semibold text-emerald-400">
          Shapeless Recipe
        </p>

        <div className="flex flex-wrap gap-3">
          {recipe.ingredients.map((ingredient) => (
            <div
              key={ingredient.id}
              className="flex items-center gap-2 rounded-lg bg-slate-700 px-3 py-2"
            >
              <img
                src={ingredient.image}
                alt={ingredient.name}
                className="h-8 w-8"
              />

              <span className="text-white">
                {ingredient.count} × {ingredient.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">
      <p className="mb-3 font-semibold text-emerald-400">
        Crafting Table
      </p>

      <div className="grid w-fit grid-cols-3 gap-2 rounded-lg bg-slate-900 p-3">
        {recipe.pattern.flat().map((cell, index) => {
          const ingredient = recipe.ingredients.find(
            (item) => item.id === cell
          );

          return (
            <div
              key={index}
              className="flex h-14 w-14 items-center justify-center rounded-md border border-slate-600 bg-slate-700"
            >
              {ingredient && (
                <img
                  src={ingredient.image}
                  alt={ingredient.name}
                  title={ingredient.name}
                  className="h-10 w-10"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}