import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:3000/borrow';

export default function Borrow() {
  const [records, setRecords] = useState([]);
  const [memberName, setMemberName] = useState('');
  const [bookTitle, setBookTitle] = useState('');

  const load = async () => {
    const res = await axios.get(API);
    setRecords(res.data);
  };

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    await axios.post(API, {
      memberName,
      bookTitle,
      borrowDate: new Date().toISOString().split('T')[0],
    });
    setMemberName('');
    setBookTitle('');
    load();
  };

  const remove = async (id) => {
    await axios.delete(`${API}/${id}`);
    load();
  };

  return (
    <div className="card p-3">
      <h4 className="mb-3">🔄 Borrow</h4>

      <form onSubmit={add} className="row g-2 mb-3">
        <div className="col-md-5">
          <input className="form-control" placeholder="Member Name"
            value={memberName} onChange={e => setMemberName(e.target.value)} required />
        </div>
        <div className="col-md-5">
          <input className="form-control" placeholder="Book Title"
            value={bookTitle} onChange={e => setBookTitle(e.target.value)} required />
        </div>
        <div className="col-md-2">
          <button className="btn btn-warning w-100">Borrow</button>
        </div>
      </form>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Member</th>
            <th>Book</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {records.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.memberName}</td>
              <td>{r.bookTitle}</td>
              <td>
                <button className="btn btn-danger btn-sm"
                  onClick={() => remove(r.id)}>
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
