import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:3000/books';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const load = async () => {
    const res = await axios.get(API);
    setBooks(res.data);
  };

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    await axios.post(API, { title, author });
    setTitle('');
    setAuthor('');
    load();
  };

  const remove = async (id) => {
    await axios.delete(`${API}/${id}`);
    load();
  };

  return (
    <div className="card p-3">
      <h4 className="mb-3">📚 Books</h4>

      {/* Form */}
      <form onSubmit={add} className="row g-2 mb-3">
        <div className="col-md-4">
          <input className="form-control" placeholder="Title"
            value={title} onChange={e => setTitle(e.target.value)} required />
        </div>
        <div className="col-md-4">
          <input className="form-control" placeholder="Author"
            value={author} onChange={e => setAuthor(e.target.value)} required />
        </div>
        <div className="col-md-4">
          <button className="btn btn-primary w-100">Add Book</button>
        </div>
      </form>

      {/* Table */}
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => remove(b.id)}
                >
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
