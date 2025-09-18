 import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { Dialog } from '@headlessui/react';

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (err) {
      console.error('Failed to fetch users', err);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (err) {
      alert('Failed to delete user.');
    }
  };

  const handleEdit = (user) => {
    setSelectedUser({ ...user });
    setEditModalOpen(true);
  };

  const updateUser = async () => {
    if (!selectedUser?.fullName || !selectedUser?.phone || !selectedUser?.role) {
      alert('Full Name, Phone, and Role are required!');
      return;
    }

    try {
      setSaving(true);
      await api.put(`/admin/users/${selectedUser.id}`, selectedUser);
      setEditModalOpen(false);
      fetchUsers();
    } catch (err) {
      alert('Failed to update user.');
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <p className="text-center text-gray-300">Loading users...</p>;

  return (
    <div className="p-4 sm:p-6 text-white bg-black min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-purple-400">👥 Manage Users</h1>

      <div className="overflow-auto rounded-xl border border-gray-700">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-800 text-purple-300">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-gray-900 divide-y divide-gray-700">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-2">{user.fullName}</td>
                <td className="px-4 py-2">{user.email}</td>
                <td className="px-4 py-2">{user.phone}</td>
                <td className="px-4 py-2">{user.role}</td>
                <td className="px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(user)}
                    className="px-3 py-1 text-sm bg-blue-600 rounded hover:bg-blue-700"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="px-3 py-1 text-sm bg-red-600 rounded hover:bg-red-700"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔧 Edit Modal */}
      <Dialog open={editModalOpen} onClose={() => setEditModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4 overflow-y-auto">
          <Dialog.Panel className="bg-gray-800 p-6 rounded-xl w-full max-w-2xl text-white">
            <Dialog.Title className="text-xl sm:text-2xl font-bold text-purple-300 mb-4">Edit User</Dialog.Title>

            {selectedUser?.profilePicUrl && (
              <div className="text-center mb-4">
                <img
                  src={selectedUser.profilePicUrl}
                  alt="Profile"
                  className="h-24 w-24 rounded-full mx-auto border border-purple-500"
                />
              </div>
            )}

            {/* 🔁 Responsive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Full Name', key: 'fullName' },
                { label: 'Phone', key: 'phone' },
                { label: 'City', key: 'city' },
                { label: 'State', key: 'state' },
                { label: 'Country', key: 'country' },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm mb-1">{label}</label>
                  <input
                    type="text"
                    value={selectedUser?.[key] || ''}
                    onChange={(e) => setSelectedUser({ ...selectedUser, [key]: e.target.value })}
                    className="w-full px-3 py-2 rounded bg-gray-700 text-white"
                  />
                </div>
              ))}

              {/* Role */}
              <div>
                <label className="block text-sm mb-1">Role</label>
                <select
                  value={selectedUser?.role || ''}
                  onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-gray-700 text-white"
                >
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm mb-1">Gender</label>
                <select
                  value={selectedUser?.gender || ''}
                  onChange={(e) => setSelectedUser({ ...selectedUser, gender: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-gray-700 text-white"
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Date of Birth */}
              <div className="sm:col-span-2">
                <label className="block text-sm mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={
                    selectedUser?.dateOfBirth
                      ? selectedUser.dateOfBirth.slice(0, 10)
                      : ''
                  }
                  onChange={(e) => setSelectedUser({ ...selectedUser, dateOfBirth: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-gray-700 text-white"
                />
              </div>
            </div>

            {/* 🔘 Buttons */}
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded"
              >
                Cancel
              </button>
              <button
                onClick={updateUser}
                disabled={saving}
                className={`px-4 py-2 bg-purple-600 rounded ${saving ? 'opacity-50 cursor-not-allowed' : 'hover:bg-purple-700'}`}
              >
                {saving ? 'Updating...' : 'Update'}
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}

export default ManageUsers;
