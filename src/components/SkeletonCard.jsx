const SkeletonCard = () => {

  return (

    <div className="w-72 bg-white rounded-2xl p-5 shadow animate-pulse space-y-4">

      <div className="h-16 w-16 bg-gray-300 rounded-full"></div>

      <div className="h-4 bg-gray-300 rounded w-32"></div>

      <div className="h-4 bg-gray-300 rounded w-40"></div>

      <div className="h-10 bg-gray-300 rounded"></div>

    </div>

  )
}

export default SkeletonCard