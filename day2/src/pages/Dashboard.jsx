import { useEffect, useState } from "react";

function Dashboard({ onLogout }) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [editUser, setEditUser] = useState(null);
  const [selectedfile, setSelectedFile] = useState({});
  const fetchUserDetails = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/user", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${localStorage.getItem("token")}`, // uncomment if backend uses JWT
        },
      });

      const data = await response.json();

      if (response.ok) {
        setUsers(data);
        setError("");
      } else {
        setError(data.message || "Failed to fetch user");
      }
    } catch (err) {
      setError("An error occurred while fetching user details.");
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, []);
  const updateUser = async () => {
    const response = await fetch(`http://localhost:5000/api/auth/user/${editUser._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(editUser),
    });

    const data = await response.json();

    if (response.ok) {
      setError("");
      // optionally refresh users: fetchUserDetails();
    } else {
      setError(data.message || "Failed to update user");
    }
  };

  const deleteUser = async (userId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/auth/user/${userId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.ok) {
        fetchUserDetails();
      } else {
        setError("Failed to delete user");
      }
    } catch (err) {
      setError("Error deleting user");
    }
  };
  const uploadImage = async (userId) => {
    const file = selectedfile[userId];
    if (!file) return alert("Please select a image first");
    const formData = new FormData();
    formData.append("profileImage", file);
    await fetch(`http://localhost:5000/api/auth/upload/${userId}`, {
      method: "POST",
      body: formData,
    });
    fetchUserDetails();
  };
  return (
    <div style={{padding:20}}>
            <h2>User Dashboard</h2>
            <button onClick={onLogout} style={{marginBottom: "20px", padding: "10px", backgroundColor: "#ff4444", color: "white", cursor: "pointer"}}>Logout</button>
            {error && <p style={{color:"red"}}>{error}</p>}
            <table border="1" cellPadding="10" cellSpacing="0">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                        <th>Profile Image</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user._id}>
                            <td>
                              {user.profileImage ? (
                                 <img src={`http://localhost:5000/${user.profileImage}`} alt="Profile" width="50" height="50" />
                              ) : (
                                   "No Image"
                              )}
                            </td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <input
                                  type="file"
                                  onChange={(e) => setSelectedFile({ ...selectedfile, [user._id]: e.target.files[0] })}
                                />
                                <button onClick={() => uploadImage(user._id)}>Upload Image</button>
                                
                                <button onClick={() => setEditUser(user)}>Edit</button>
                                <button onClick={() => deleteUser(user._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default Dashboard;
