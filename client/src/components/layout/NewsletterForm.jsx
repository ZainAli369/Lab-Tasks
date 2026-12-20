import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setJoined(true);
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <p className="mb-3 font-semibold">Get drop alerts</p>
      <label htmlFor="newsletter" className="sr-only">Email</label>
      <div className="flex gap-2">
        <input
          id="newsletter"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="field"
        />
        <button type="submit" className="btn shrink-0">
          {joined ? 'Joined' : 'Join'}
        </button>
      </div>
    </form>
  );
}
