// import Link from 'next/link';
// import { useEffect, useState } from 'react';

// const API = process.env.NEXT_PUBLIC_API_URL;

// export default function Home() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchUsers = async () => {
//     setLoading(true);
//     const res = await fetch(`${API}/users`);
//     const data = await res.json();
//     setUsers(data);
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleDelete = async (id) => {
//     if (!confirm('Delete this user?')) return;
//     await fetch(`${API}/users/${id}`, { method: 'DELETE' });
//     fetchUsers();
//   };

//   return (
//     <div style={{ padding: 24 }}>
//       <h1>Users</h1>
//       <Link href="/users/create"><button>Create User</button></Link>
//       {loading ? <p>Loading...</p> : (
//         <table border="1" cellPadding="8" style={{ marginTop: 16 }}>
//           <thead>
//             <tr>
//               <th>ID</th><th>Name</th><th>Email</th><th>Age</th><th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.length === 0 && <tr><td colSpan="5">No users</td></tr>}
//             {users.map(u => (
//               <tr key={u.id}>
//                 <td>{u.id}</td>
//                 <td><Link href={`/users/${u.id}`}>{u.name}</Link></td>
//                 <td>{u.email}</td>
//                 <td>{u.age ?? '-'}</td>
//                 <td>
//                   <Link href={`/users/${u.id}/edit`}><button>Edit</button></Link>
//                   <button onClick={() => handleDelete(u.id)} style={{ marginLeft: 8 }}>Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }
