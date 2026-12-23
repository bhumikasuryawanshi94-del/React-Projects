import React from 'react'


function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {

  return (
    <div className="flex items-center justify-center gap-3 mb-6">

      <label className="font-semibold text-gray-700">
        Category:
      </label>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >

        <option value="all">All Categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}

      </select>

    </div>
  )
}

export default CategoryFilter
