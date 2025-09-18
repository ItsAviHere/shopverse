 import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUserProfile, fetchCurrentUser } from "../features/cart/userSlice";

const EditProfilePage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const loading = useSelector((state) => state.user.loading);

  const [formData, setFormData] = useState({
    dateOfBirth: "",
    address: "",
    bio: "",
    gender: "",
    nationality: "",
    country: "",
    state: "",
    city: "",
    languages: "",
  });

  const [profilePic, setProfilePic] = useState(null);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setFormData({
        dateOfBirth: user.dateOfBirth || "",
        address: user.address || "",
        bio: user.bio || "",
        gender: user.gender || "",
        nationality: user.nationality || "",
        country: user.country || "",
        state: user.state || "",
        city: user.city || "",
        languages: user.languages ? user.languages.join(", ") : "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setProfilePic(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    for (const key in formData) {
      form.append(key, formData[key]);
    }
    if (profilePic) {
      form.append("profilePic", profilePic);
    }

    dispatch(updateUserProfile(form)).then(() => {
      dispatch(fetchCurrentUser());
    });
  };

  return (
    <div className="max-w-xl mx-auto p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">📝 Edit Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

         
        <div>
          <label className="block font-medium text-sm">Username</label>
          <input
            type="text"
            value={user?.username || ""}
            disabled
            className="w-full border rounded px-3 py-2 bg-gray-100"
          />
        </div>
        <div>
          <label className="block font-medium text-sm">Email</label>
          <input
            type="email"
            value={user?.email || ""}
            disabled
            className="w-full border rounded px-3 py-2 bg-gray-100"
          />
        </div>
        <div>
          <label className="block font-medium text-sm">Phone</label>
          <input
            type="text"
            id="phone"
            value={user?.phone || ""}
            disabled
            className="w-full border rounded px-3 py-2 bg-gray-100"
          />
        </div>

        
        {[
          { label: "Date of Birth", name: "dateOfBirth", type: "date" },
          { label: "Address", name: "address" },
          { label: "Bio", name: "bio" },
          { label: "Gender", name: "gender" },
          { label: "Nationality", name: "nationality" },
          { label: "Country", name: "country" },
          { label: "State", name: "state" },
          { label: "City", name: "city" },
          { label: "Languages (comma separated)", name: "languages" },
        ].map(({ label, name, type = "text" }) => (
          <div key={name}>
            <label className="block font-medium text-sm">{label}</label>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>
        ))}

        
        <div>
          <label className="block font-medium text-sm">Profile Picture</label>
          <input type="file" accept="image/*" name="profilepic" onChange={handleImageChange} />
        </div>

        
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {loading ? "Saving..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
};

export default EditProfilePage;
