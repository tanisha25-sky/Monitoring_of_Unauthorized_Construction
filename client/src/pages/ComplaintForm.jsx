import { useState } from 'react';

export default function ComplaintForm() {
  const [form, setForm] = useState({
    name: '',
    location: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Complaint Submitted Successfully');
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-xl w-full max-w-lg"
      >
        <h1 className="text-3xl font-bold mb-6 text-blue-700">
          Raise Complaint
        </h1>

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="text"
          placeholder="Location"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <textarea
          placeholder="Complaint Description"
          className="w-full border p-3 mb-4 rounded"
          rows="5"
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          type="file"
          className="mb-4"
        />

        <button className="bg-blue-700 text-white px-6 py-3 rounded-lg w-full">
          Submit Complaint
        </button>
      </form>
    </div>
  );
}