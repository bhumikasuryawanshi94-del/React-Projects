import React from 'react'

function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {

  return (
    <div className="flex justify-center items-center gap-3 mb-6">

      <label className="font-semibold">
        Select Category:
      </label>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="border rounded-lg px-4 py-2 bg-white"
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
