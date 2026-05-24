export default function CitizenPortal() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-6 text-blue-700">
        Citizen Monitoring Portal
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-2">
            Raise Complaint
          </h2>
          <p>
            Report unauthorized construction activity in your area.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-2">
            Upload Evidence
          </h2>
          <p> Upload photos or videos of illegal construction.
          </p>
        </div>
         <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-2">
            Track Complaint
          </h2>
          <p>
            Track complaint status in real time.
          </p>
        </div>
      </div>
    </div>
  );
}