import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!token || !currentUser) {
      navigate("/");
    } else {
      setUser(currentUser);
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      setUsers(storedUsers);
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  const deleteUser = (index) => {
    const newUsers = users.filter((_, i) => i !== index);
    setUsers(newUsers);
    localStorage.setItem("users", JSON.stringify(newUsers));
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditName(users[index].name);
    setEditEmail(users[index].email);
  };

  const saveEdit = () => {
    const newUsers = [...users];
    newUsers[editingIndex] = { ...newUsers[editingIndex], name: editName, email: editEmail };
    setUsers(newUsers);
    localStorage.setItem("users", JSON.stringify(newUsers));
    setEditingIndex(null);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-r from-green-100 to-blue-100 p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-4 text-gray-700">Dashboard</h1>
        {user && <p className="text-xl mb-6 text-gray-600">Welcome, {user.name}!</p>}

        <h2 className="text-2xl mb-2 font-semibold">Registered Users</h2>
        {users.length === 0 && <p className="text-gray-500">No users found</p>}

        <ul>
          {users.map((u, i) => (
            <li key={i} className="flex items-center justify-between mb-2 border-b pb-2">
              {editingIndex === i ? (
                <div className="flex-1 flex flex-col">
                  <input className="border p-1 mb-1 rounded" value={editName} onChange={(e) => setEditName(e.target.value)} />
                  <input className="border p-1 rounded" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
                </div>
              ) : (
                <div>
                  <p className="font-medium">{u.name}</p>
                  <p className="text-gray-500 text-sm">{u.email}</p>
                </div>
              )}

              <div className="flex gap-2">
                {editingIndex === i ? (
                  <button className="bg-green-500 text-white px-2 rounded" onClick={saveEdit}>Save</button>
                ) : (
                  <button className="bg-yellow-400 text-white px-2 rounded" onClick={() => startEdit(i)}>Edit</button>
                )}
                <button className="bg-red-500 text-white px-2 rounded" onClick={() => deleteUser(i)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>

        <button onClick={logout} className="bg-red-600 hover:bg-red-700 text-white font-semibold p-3 rounded w-full mt-6 transition duration-200">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
