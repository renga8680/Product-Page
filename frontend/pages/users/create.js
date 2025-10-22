// import { useState } from 'react';
// import { useRouter } from 'next/router';
// const API = process.env.NEXT_PUBLIC_API_URL;

// export default function CreateUser() {
//   const router = useRouter();
//   const [form, setForm] = useState({ name: '', email: '', age: '' });
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     const res = await fetch(`${API}/users`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ name: form.name, email: form.email, age: form.age || null })
//     });
//     if (!res.ok) {
//       const err = await res.json();
//       setError(err.error || 'Failed to create');
//       return;
//     }
//     router.push('/');
//   };

//   return (
//     <div style={{ padding: 24 }}>
//       <h1>Create User</h1>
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
//           <button type="submit">Create</button>
//           <button type="button" onClick={() => router.back()} style={{ marginLeft: 8 }}>Cancel</button>
//         </div>
//         {error && <p style={{ color: 'red' }}>{error}</p>}
//       </form>
//     </div>
//   );
// }
