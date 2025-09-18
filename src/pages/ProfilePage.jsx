 import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser, updateUserProfile } from "../features/cart/userSlice";

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { currentUser: user, loading } = useSelector((state) => state.user);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setPreview(
        user.profilePicUrl?.startsWith("http")
          ? user.profilePicUrl
          : `http://localhost:8081${user.profilePicUrl}`
      );
    }
  }, [user]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreview("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    if (image) {
      data.append("profilePic", image);
    } else {
      data.append("profilePic", "");
    }
    dispatch(updateUserProfile(data));
  };

  console.log(user);

  if (!user) return <p className="text-white p-10">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white px-6 py-10">
      <div className="max-w-5xl mx-auto bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-2xl border border-gray-700 shadow-2xl p-10 backdrop-blur-md">
        <h1 className="text-4xl font-extrabold mb-10 text-purple-500 tracking-wide">
          👤 Profile Settings
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col md:flex-row gap-12 items-start">
            
            <div className="flex flex-col items-center gap-4">
              <div className="relative group">
                <img
                  src={preview}
                  alt="Profile Preview"
                  className="w-32 h-32 rounded-full object-cover border-4 border-purple-600 shadow-lg transition duration-300 group-hover:brightness-75"
                />
                <label
                  htmlFor="profile-pic"
                  className="absolute bottom-0 right-0 transform translate-x-1/4 translate-y-1/4 bg-purple-600 hover:bg-purple-700 text-xs text-white px-2 py-1 rounded-full cursor-pointer transition shadow"
                >
                  ✎ Edit
                </label>
                <input
                  id="profile-pic"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>

              {preview && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="mt-2 text-xs px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full shadow transition"
                >
                  ❌ Remove
                </button>
              )}

              <div className="text-sm text-gray-400 mt-2 text-center">
                <p>JPG, PNG supported | Max 2MB</p>
                {image && <p className="text-purple-300 mt-1">{image.name}</p>}
              </div>
            </div>

             
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ReadOnlyField label="Full Name" value={user.fullName} />
              <ReadOnlyField label="Phone Number" value={user.phone || "N/A"} />
              <ReadOnlyField label="Email Address" value={user.email} />
              <div className="col-span-1 sm:col-span-2 mt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold shadow-lg transition"
                >
                  {loading ? "Updating..." : "💾 Save Picture"}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const ReadOnlyField = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-gray-400 text-sm font-medium">{label}</p>
    <div className="bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white font-medium">
      {value}
    </div>
  </div>
);

export default ProfilePage;
