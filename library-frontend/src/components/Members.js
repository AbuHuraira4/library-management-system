import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:3000/members';

export default function Members() {
  const [members, setMembers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const load = async () => {
    const res = await axios.get(API);
    setMembers(res.data);
  };

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    await axios.post(API, { name, email, phone });
    setName('');
    setEmail('');
    setPhone('');
    load();
  };

  const remove = async (id) => {
    await axios.delete(`${API}/${id}`);
    load();
  };

  return (
    <div className="card p-3">
      <h4 className="mb-3">🧑 Members</h4>

      <form onSubmit={add} className="row g-2 mb-3">
        <div className="col-md-3">
          <input className="form-control" placeholder="Name"
            value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div className="col-md-4">
          <input className="form-control" placeholder="Email"
            value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div className="col-md-3">
          <input className="form-control" placeholder="Phone"
            value={phone} onChange={e => setPhone(e.target.value)} required />
        </div>
        <div className="col-md-2">
          <button className="btn btn-success w-100">Add</button>
        </div>
      </form>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {members.map(m => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.name}</td>
              <td>{m.email}</td>
              <td>{m.phone}</td>
              <td>
                <button className="btn btn-danger btn-sm"
                  onClick={() => remove(m.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
