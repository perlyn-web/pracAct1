import { useState, useEffect } from "react"
import axios from "axios";
export default function HTTPMethodsDemo() {
const [data, setData] = useState(null);
const [editingId, setEditingId] = useState(null);
const [editName, setEditName] = useState('');
const [editEmail, setEditEmail] = useState('');

useEffect(() => {
axios.get(`https://jsonplaceholder.typicode.com/users`)
.then((res) => {
setData(res.data);
})
.catch(err => {
console.error(err);
});
}, [])

const handleEdit = (user) => {
setEditingId(user.id);
setEditName(user.name);
setEditEmail(user.email);
}

const handleSave = () => {
setData(data.map(user => user.id === editingId ? {...user, name: editName, email: editEmail} : user));
setEditingId(null);
}

const handleCancel = () => {
setEditingId(null);
}

const handleDelete = (id) => {
if (window.confirm('Are you sure you want to delete this user?')) {
setData(data.filter(user => user.id !== id));
}
}

return (
<>
<h1>This is an HTTP Methods demo.</h1>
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
<button onClick={handleSave}>Save</button>
<button onClick={handleCancel}>Cancel</button>
</td>
</>
) : (
<>
<td>{value.name}</td>
<td>{value.email}</td>
<td>
<button onClick={() => handleEdit(value)}>Edit</button>
<button onClick={() => handleDelete(value.id)}>Delete</button>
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