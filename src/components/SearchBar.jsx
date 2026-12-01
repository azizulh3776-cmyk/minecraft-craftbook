export default function SearchBar({
  search,
  setSearch,
  category,
  setCategory,
}) {
  return (
    <div className="mb-8 flex flex-col gap-3 md:flex-row">
      <input
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search for an item..."
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-emerald-500"
      />

      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-emerald-500"
      >
        <option value="All">All Categories</option>
        <option value="Blocks">Blocks</option>
        <option value="Tools">Tools</option>
        <option value="Combat">Combat</option>
        <option value="Food">Food</option>
        <option value="Redstone">Redstone</option>
      </select>
    </div>
  );
}