const Profile = () => {
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-semibold mb-4">My Profile</h1>

      {/* User Info */}
      <div className="mb-6">
        <p><span className="font-semibold">Name:</span> Damini S</p>
        <p><span className="font-semibold">Email:</span> damini@example.com</p>
        <p><span className="font-semibold">Address:</span> 123, MG Road, Bangalore</p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mb-8">
        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Edit Profile</button>
        <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Logout</button>
      </div>

      {/* Order Summary */}
      <div>
        <h2 className="text-xl font-semibold mb-2">My Orders</h2>
        <div className="border p-4 rounded bg-gray-50">
          <p><span className="font-semibold">Order ID:</span> #123456</p>
          <p><span className="font-semibold">Date:</span> 12 July 2025</p>
          <p><span className="font-semibold">Items:</span> Kurti x1, Watch x1</p>
          <p><span className="font-semibold">Status:</span> Delivered ✅</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
