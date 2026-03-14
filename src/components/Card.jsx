import React from "react";

const Card = ({ user }) => {

  const { name, email, location, picture, login, dob, phone } = user;

  return (

    <article className="group w-72 bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">

      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-100 px-6 pt-6 pb-4">

        <header className="flex justify-between items-center mb-4">

          <span className="text-xs font-bold text-amber-700 bg-amber-200 px-3 py-1 rounded-full uppercase">
            {location.country}
          </span>

          <div className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center">
            🔖
          </div>

        </header>

        {/* Avatar */}
        <div className="flex items-center gap-4">

          <img
            src={picture.large}
            alt={name.first}
            className="w-16 h-16 rounded-xl object-cover"
          />

          <div>

            <p className="text-xl font-bold text-gray-900">
              {name.first} {name.last}
            </p>

            <p className="text-xs text-gray-500">
              @{login.username}
            </p>

          </div>

        </div>

      </section>

      {/* Info */}
      <footer className="px-5 py-4 space-y-3">

        <p className="text-sm text-gray-600">
          📧 {email}
        </p>

        <p className="text-sm text-gray-600">
          📞 {phone}
        </p>

        <p className="text-sm text-gray-600">
          🎂 Age: <strong>{dob.age}</strong>
        </p>

        <button className="w-full bg-gray-900 hover:bg-amber-500 text-white text-sm font-semibold py-2.5 rounded-xl transition">
          View Profile
        </button>

      </footer>

    </article>

  )
}

export default Card