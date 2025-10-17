import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [workItems, setWorkItems] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchWorkItems();
  }, []);

  const fetchWorkItems = async () => {
    try {
      const response = await fetch('/api/work-items');
      const items = await response.json();
      setWorkItems(items);
    } catch (error) {
      console.error('Error fetching work items:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/work-items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
      });
      
      if (response.ok) {
        setTitle('');
        setDescription('');
        fetchWorkItems();
      }
    } catch (error) {
      console.error('Error creating work item:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Work Item Tracker</h1>
      
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Work Item'}
        </button>
      </form>

      <div className="items">
        <h2>Work Items ({workItems.length})</h2>
        {workItems.map(item => (
          <div key={item.id} className="item">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small>Created: {new Date(item.createdAt).toLocaleDateString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;