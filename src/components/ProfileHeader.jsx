export default function ProfileHeader() {
  return (
    <div className="relative">
      {/* Banner */}
      <div className="h-40 bg-gradient-to-r from-teal-400 to-teal-500 rounded-xl" />

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow p-6 flex items-center gap-6 -mt-16 mx-6">
        <div className="w-20 h-20 bg-gray-300 rounded-xl" />

        <div>
          <h3 className="text-xl font-semibold">Esthera Jackson</h3>
          <p className="text-gray-500">esthera@simmmple.com</p>
        </div>
      </div>
    </div>
  );
}
