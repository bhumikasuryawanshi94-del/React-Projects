import React from 'react'

function JobPreview({ formData }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-xl font-bold mb-5 text-blue-700">
        Application Preview
      </h2>

      <p className="mb-3">
        <strong>Name:</strong> {formData.name || "Not entered"}
      </p>

      <p className="mb-3">
        <strong>Email:</strong> {formData.email || "Not entered"}
      </p>

      <p className="mb-3">
        <strong>Phone:</strong> {formData.phone || "Not entered"}
      </p>

      <p className="mb-3">
        <strong>Position:</strong> {formData.position || "Not selected"}
      </p>

      <p className="mb-3">
        <strong>Experience:</strong> {formData.experience || "Not selected"}
      </p>

      <div>
        <strong>Skills:</strong>

        <p className="mt-2">
          {formData.skills.length > 0
            ? formData.skills.join(", ")
            : "No skills selected"}
        </p>
      </div>

    </div>
  )
}

export default JobPreview
