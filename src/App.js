import React, { useState, useEffect } from "react";
import Card from "./components/Card";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://randomuser.me/api/?results=10");
        if (!response.ok) throw new Error("Failed to fetch users");
        const data = await response.json();
        setUsers(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-orange-50 to-amber-100 px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">
          User <span className="text-amber-500">Directory</span>
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          Fetched from RandomUser API — {users.length} users loaded
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-amber-400 border-t-transparent animate-spin"></div>
          <p className="text-gray-500 text-sm font-medium">Loading users...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="max-w-md mx-auto bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
          <p className="text-red-600 font-semibold">Something went wrong!</p>
          <p className="text-red-400 text-sm mt-1">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-red-500 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-red-600 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Cards Grid */}
      {!loading && !error && (
        <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
          {users.map((user) => (
            <Card key={user.login.uuid} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
