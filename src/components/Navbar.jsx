const Navbar = ({ search, setSearch, country, setCountry, dark, setDark, users }) => {

  const countries = [...new Set(users.map((u) => u.location.country))]

  return (

    <div className="flex flex-wrap gap-4 justify-center items-center p-6">

      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-4 py-2 rounded-lg border"
      />

      <select
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        className="px-4 py-2 rounded-lg border"
      >

        <option value="all">All Countries</option>

        {countries.map((c, i) => (
          <option key={i}>{c}</option>
        ))}

      </select>

      <button
        onClick={() => setDark(!dark)}
        className="bg-black text-white px-4 py-2 rounded-lg"
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

    </div>

  )
}

export default Navbar