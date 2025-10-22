// import { useState, useEffect } from 'react';
// import { useRouter } from 'next/router';
// const API = process.env.NEXT_PUBLIC_API_URL;

// export default function EditUser() {
//   const router = useRouter();
//   const { id } = router.query;
//   const [form, setForm] = useState({ name: '', email: '', age: '' });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     if (!id) return;
//     const fetchUser = async () => {
//       setLoading(true);
//       const res = await fetch(`${API}/users/${id}`);
//       if (!res.ok) {
//         setError('User not found');
//         setLoading(false);
//         return;
//       }
//       const data = await res.json();
//       setForm({ name: data.name, email: data.email, age: data.age ?? '' });
//       setLoading(false);
//     };
//     fetchUser();
//   }, [id]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     const res = await fetch(`${API}/users/${id}`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ name: form.name, email: form.email, age: form.age || null })
//     });
//     if (!res.ok) {
//       const err = await res.json();
//       setError(err.error || 'Failed to update');
//       return;
//     }
//     router.push('/');
//   };

//   if (loading) return <div style={{ padding: 24 }}>Loading...</div>;

//   return (
//     <div style={{ padding: 24 }}>
//       <h1>Edit User</h1>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name</label><br/>
//           <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
//         </div>
//         <div>
//           <label>Email</label><br/>
//           <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
//         </div>
//         <div>
//           <label>Age</label><br/>
//           <input type="number" value={form.age} onChange={e => setForm({...form, age: e.target.value})} />
//         </div>
//         <div style={{ marginTop: 12 }}>
//           <button type="submit">Save</button>
//           <button type="button" onClick={() => router.back()} style={{ marginLeft: 8 }}>Cancel</button>
//         </div>
//         {error && <p style={{ color: 'red' }}>{error}</p>}
//       </form>
//     </div>
//   );
// }
