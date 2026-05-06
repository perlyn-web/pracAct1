import { useState, useEffect } from "react"
import axios from "axios";
export default function HTTPMethodsDemo() {
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [editingId, setEditingId] = useState(null);
const [editName, setEditName] = useState('');
const [editEmail, setEditEmail] = useState('');
const [saving, setSaving] = useState(false);
const [deleting, setDeleting] = useState(null);
const [newName, setNewName] = useState('');
const [newEmail, setNewEmail] = useState('');
const [adding, setAdding] = useState(false);

useEffect(() => {
axios.get(`https://jsonplaceholder.typicode.com/users`)
.then((res) => {
setData(res.data);
setLoading(false);
})
.catch(err => {
setError(err.message);
setLoading(false);
console.error(err);
});
}, [])

const handleEdit = (user) => {
setEditingId(user.id);
setEditName(user.name);
setEditEmail(user.email);
}

const handleSave = async () => {
setSaving(true);
try {
const response = await axios.put(`https://jsonplaceholder.typicode.com/users/${editingId}`, {
name: editName,
email: editEmail
});
console.log('PUT response:', response);
setData(data.map(user => user.id === editingId ? {...user, name: editName, email: editEmail} : user));
setEditingId(null);
} catch (err) {
console.error('Error updating user:', err);
alert('Failed to update user: ' + err.message);
} finally {
setSaving(false);
}
}

const handleCancel = () => {
setEditingId(null);
}

const handleDelete = async (id) => {
if (window.confirm('Are you sure you want to delete this user?')) {
setDeleting(id);
try {
const response = await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
console.log('DELETE response:', response);
setData(data.filter(user => user.id !== id));
} catch (err) {
console.error('Error deleting user:', err);
alert('Failed to delete user: ' + err.message);
} finally {
setDeleting(null);
}
}
}

const handleAdd = async (e) => {
e.preventDefault();
if (!newName || !newEmail) return;
setAdding(true);
try {
const response = await axios.post(`https://jsonplaceholder.typicode.com/users`, {
name: newName,
email: newEmail
});
console.log('POST response:', response);
setData([...data, response.data]);
setNewName('');
setNewEmail('');
} catch (err) {
console.error('Error adding user:', err);
alert('Failed to add user: ' + err.message);
} finally {
setAdding(false);
}
}

if (loading) return <p>Loading...</p>;
if (error) return <p>Error: {error}</p>;

return (
<>
<h1>This is an HTTP Methods demo.</h1>
<form onSubmit={handleAdd}>
<input
type="text"
placeholder="Name"
value={newName}
onChange={(e) => setNewName(e.target.value)}
required
/>
<input
type="email"
placeholder="Email"
value={newEmail}
onChange={(e) => setNewEmail(e.target.value)}
required
/>
<button type="submit" disabled={adding}>{adding ? 'Adding...' : 'Add User'}</button>
</form>
{data && (
<table border="1">
<thead>
<tr>
<th>Name</th>
<th>Email</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{data.map((value) => (
<tr key={value.id}>
{editingId === value.id ? (
<>
<td><input value={editName} onChange={(e) => setEditName(e.target.value)} /></td>
<td><input value={editEmail} onChange={(e) => setEditEmail(e.target.value)} /></td>
<td>
<button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
<button onClick={handleCancel} disabled={saving}>Cancel</button>
</td>
</>
) : (
<>
<td>{value.name}</td>
<td>{value.email}</td>
<td>
<button onClick={() => handleEdit(value)}>Edit</button>
<button onClick={() => handleDelete(value.id)} disabled={deleting === value.id}>{deleting === value.id ? 'Deleting...' : 'Delete'}</button>
</td>
</>
)}
</tr>
))}
</tbody>
</table>
)}
</>
)
}