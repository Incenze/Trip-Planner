import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [tripName, setTripName] = useState('Summer Vacation 2024')
  const [destinations, setDestinations] = useState(() => {
  const saved = localStorage.getItem('destinations')
  return saved ? JSON.parse(saved) : [
    { id: 1, name: 'Paris, France', votes: 3, addedBy: 'You' },
    { id: 2, name: 'Tokyo, Japan', votes: 5, addedBy: 'You' },
  ]
})
  const [newDestination, setNewDestination] = useState('')
  
  useEffect(() => {
  localStorage.setItem('destinations', JSON.stringify(destinations))
}, [destinations])

  const addDestination = (e) => {
    e.preventDefault()
    if (newDestination.trim()) {
      const destination = {
        id: Date.now(),
        name: newDestination,
        votes: 0,
        addedBy: 'You'
      }
      setDestinations([...destinations, destination])
      setNewDestination('')
    }
  }

  const vote = (id, delta) => {
    setDestinations(destinations.map(dest => 
      dest.id === id 
        ? { ...dest, votes: Math.max(0, dest.votes + delta) }
        : dest
    ))
  }

  const removeDestination = (id) => {
    setDestinations(destinations.filter(dest => dest.id !== id))
  }

  // Sort by votes (highest first)
  const sortedDestinations = [...destinations].sort((a, b) => b.votes - a.votes)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {tripName}
          </h1>
          <p className="text-gray-600">
            Plan your trip together! Add destinations and vote on favorites.
          </p>
        </div>

        {/* Add Destination Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Add a Destination
          </h2>
          <form onSubmit={addDestination} className="flex gap-2">
            <input
              type="text"
              value={newDestination}
              onChange={(e) => setNewDestination(e.target.value)}
              placeholder="e.g., Barcelona, Spain"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Add
            </button>
          </form>
        </div>

        {/* Destinations List */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Destinations ({destinations.length})
          </h2>
          
          {destinations.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No destinations yet. Add one above to get started!
            </p>
          ) : (
            <div className="space-y-3">
              {sortedDestinations.map((dest, index) => (
                <div
                  key={dest.id}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  {/* Rank Badge */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index === 0 ? 'bg-yellow-400 text-yellow-900' :
                    index === 1 ? 'bg-gray-300 text-gray-700' :
                    index === 2 ? 'bg-orange-400 text-orange-900' :
                    'bg-gray-200 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>

                  {/* Destination Info */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {dest.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Added by {dest.addedBy}
                    </p>
                  </div>

                  {/* Voting Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => vote(dest.id, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                      aria-label="Downvote"
                    >
                      ↓
                    </button>
                    <span className="font-bold text-lg min-w-[2rem] text-center text-gray-700">
                      {dest.votes}
                    </span>
                    <button
                      onClick={() => vote(dest.id, 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
                      aria-label="Upvote"
                    >
                      ↑
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeDestination(dest.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="Remove"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>🚀 This is your MVP! Next steps: Add Firebase for real-time collaboration.</p>
        </div>
      </div>
    </div>
  )
}

export default App
