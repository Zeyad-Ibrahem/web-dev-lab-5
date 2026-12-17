import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function useSavedState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initialValue; }
    catch { return initialValue; }
  });
  function update(next) {
    setValue(previous => {
      const result = typeof next === 'function' ? next(previous) : next;
      localStorage.setItem(key, JSON.stringify(result));
      return result;
    });
  }
  return [value, update];
}

function RatingInput({ value, onChange }) {
  return <fieldset className="rating-input"><legend>Your rating</legend>{[1, 2, 3, 4, 5].map(star =>
    <button key={star} type="button" className={star <= value ? 'selected' : ''} onClick={() => onChange(star)} aria-label={`${star} star${star > 1 ? 's' : ''}`} aria-pressed={star === value}>★</button>
  )}</fieldset>;
}

function WatchList() {
  const [movies, setMovies] = useSavedState('zeyad-lab5-movies', []);
  const [title, setTitle] = useState('');
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(0);
  function addMovie(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle || !rating) return;
    setMovies(previous => [{ id: crypto.randomUUID(), title: cleanTitle, review: review.trim(), rating }, ...previous]);
    setTitle(''); setReview(''); setRating(0);
  }
  return <div className="columns"><section className="panel"><p className="eyebrow">Create an entry</p><h2>Add a movie</h2><form onSubmit={addMovie}><label>Movie title<input value={title} onChange={event => setTitle(event.target.value)} placeholder="e.g. The Matrix" maxLength="100" required /></label><label>Your review<textarea value={review} onChange={event => setReview(event.target.value)} placeholder="What did you think?" rows="4" maxLength="500" /></label><RatingInput value={rating} onChange={setRating}/><button className="primary" disabled={!rating}>Add to watch list</button></form></section><section className="list-area"><div className="section-heading"><div><p className="eyebrow">Your collection</p><h2>Watched movies</h2></div><span className="count">{movies.length} {movies.length === 1 ? 'movie' : 'movies'}</span></div>{movies.length === 0 ? <p className="empty">Your watch list is empty. Add your first movie.</p> : <div className="movie-list">{movies.map(movie => <article className="movie" key={movie.id}><div className="movie-icon">🎬</div><div className="movie-body"><h3>{movie.title}</h3><p className="stars" aria-label={`${movie.rating} out of 5 stars`}>{'⭐'.repeat(movie.rating)}</p><p>{movie.review || 'No review added.'}</p></div><button className="remove" onClick={() => setMovies(previous => previous.filter(item => item.id !== movie.id))} aria-label={`Remove ${movie.title}`}>×</button></article>)}</div>}</section></div>;
}

const starterComments = [
  { id: 'demo-1', name: 'Sara', text: 'Great explanation of components!', likes: 5, liked: false },
  { id: 'demo-2', name: 'Omar', text: 'Props finally make sense to me.', likes: 2, liked: false },
  { id: 'demo-3', name: 'Ali', text: 'Can we do a lab on useState next week?', likes: 7, liked: false }
];
function Comments() {
  const [comments, setComments] = useSavedState('zeyad-lab5-comments', starterComments);
  const [text, setText] = useState('');
  function post(event) {
    event.preventDefault(); const clean = text.trim(); if (!clean) return;
    setComments(previous => [...previous, { id: crypto.randomUUID(), name: 'Zeyad', text: clean, likes: 0, liked: false }]); setText('');
  }
  function toggleLike(id) {
    setComments(previous => previous.map(comment => comment.id === id ? { ...comment, likes: comment.likes + (comment.liked ? -1 : 1), liked: !comment.liked } : comment));
  }
  return <section className="comments-panel"><p className="eyebrow">React practice</p><h2>Comments ({comments.length})</h2><form className="comment-form" onSubmit={post}><label className="sr-only" htmlFor="new-comment">Write a comment</label><input id="new-comment" value={text} onChange={event => setText(event.target.value)} placeholder="Write a comment..." maxLength="250" required/><button className="primary">Post</button></form><div className="comments-list">{comments.map(comment => <article className="comment" key={comment.id}><div className="avatar" aria-hidden="true">{comment.name[0]}</div><div className="comment-bubble"><strong>{comment.name}</strong><p>{comment.text}</p><button className={comment.liked ? 'like liked' : 'like'} onClick={() => toggleLike(comment.id)} aria-label={`${comment.liked ? 'Unlike' : 'Like'} comment by ${comment.name}`}>♥ {comment.likes}</button></div></article>)}</div></section>;
}

function App() {
  const [view, setView] = useState('movies');
  return <><header><div className="container"><p className="eyebrow">CSE343 · LAB 05 · 18P4163</p><h1>React Lab Projects</h1><p>Movie watch list and comments board by Zeyad Magdy Mostafa.</p><nav aria-label="Project view"><button className={view === 'movies' ? 'active' : ''} onClick={() => setView('movies')}>🎬 Movie watch list</button><button className={view === 'comments' ? 'active' : ''} onClick={() => setView('comments')}>💬 Comments board</button></nav></div></header><main className="container">{view === 'movies' ? <WatchList/> : <Comments/>}</main><footer>Made for CSE343 Web Development · Zeyad Magdy Mostafa</footer></>;
}

createRoot(document.getElementById('root')).render(<App/>);
