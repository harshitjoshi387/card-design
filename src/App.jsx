import { useEffect, useState } from "react"
import axios from "axios"
import Card from "./components/Card"
import SkeletonCard from "./components/SkeletonCard"
import Navbar from "./components/Navbar"

function App() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [country, setCountry] = useState("all")
  const [dark, setDark] = useState(false)

  useEffect(() => {

    const getUsers = async () => {

      const res = await axios.get(
        "https://randomuser.me/api/?results=12"
      )

      setUsers(res.data.results)
      setLoading(false)
    }

    getUsers()

  }, [])

  // filtering
  const filteredUsers = users.filter((user) => {

    const matchName =
      user.name.first.toLowerCase().includes(search.toLowerCase())

    const matchCountry =
      country === "all" || user.location.country === country

    return matchName && matchCountry
  })

  return (

    <div className={dark ? "dark bg-gray-900 min-h-screen" : "bg-gray-100 min-h-screen"}>

      <Navbar
        search={search}
        setSearch={setSearch}
        country={country}
        setCountry={setCountry}
        dark={dark}
        setDark={setDark}
        users={users}
      />

      <div className="flex flex-wrap gap-8 justify-center p-10">

        {loading
          ? Array(6).fill().map((_, i) => <SkeletonCard key={i} />)
          : filteredUsers.map((user, index) => (
              <Card key={index} user={user} />
            ))}

      </div>

    </div>

  )
}

export default App