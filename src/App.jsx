import React, { useRef, useState } from 'react';
import { addBubble, readBubbles, reactions, saveBubbles, vote } from './bubbles.js';
import './App.css';

function browserStorage() {
  try { return window.localStorage; } catch { return undefined; }
}

export default function App() {
  const [bubbles, setBubbles] = useState(() => readBubbles(browserStorage()));
  const [query, setQuery] = useState('');
  const [title, setTitle] = useState('');
  const [notSaved, setNotSaved] = useState(false);
  const dialog = useRef(null);
  const shown = bubbles.filter((bubble) => bubble.title.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => b.score - a.score);

  function update(next) {
    setBubbles(next);
    setNotSaved(!saveBubbles(browserStorage(), next));
  }

  function submit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    update(addBubble(bubbles, title, crypto.randomUUID()));
    setTitle('');
    dialog.current.close();
  }

  return (
    <div className="App">
      <nav aria-label="BBLY.IO" className="preview-nav">
        <strong>BBLY.IO</strong>
        <button className="btn btn-outline-primary" onClick={() => dialog.current.showModal()}>New post</button>
        <label>Filter posts <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      </nav>
      <main className="preview-main">
        <h1>BBLY.IO</h1>
        <p>Local preview. Posts and votes stay in this browser; peer sync is off.</p>
        {notSaved && <p role="status">Browser storage is unavailable. Changes last until you reload.</p>}
        {shown.length === 0 && <p>No matching posts.</p>}
        <ul className="preview-list">
          {shown.map((bubble) => (
            <li key={bubble.id} className="card border-secondary">
              <div className="card-body">
                <h2>{bubble.title}</h2>
                <p>Score: {bubble.score}</p>
                <div className="reactions">
                  {Object.keys(reactions).map((name) => (
                    <button key={name} type="button" className="btn btn-outline-secondary"
                      onClick={() => update(vote(bubbles, bubble.id, name))}>
                      {name} ({bubble[name]})
                    </button>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>
      <dialog ref={dialog} aria-labelledby="new-post-title" className="preview-dialog">
        <form onSubmit={submit}>
          <h2 id="new-post-title">New post</h2>
          <label>Story title <input autoFocus required maxLength={160} value={title} onChange={(event) => setTitle(event.target.value)} /></label>
          <div className="reactions">
            <button type="button" className="btn btn-outline-secondary" onClick={() => dialog.current.close()}>Cancel</button>
            <button type="submit" className="btn btn-outline-primary">Post</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
