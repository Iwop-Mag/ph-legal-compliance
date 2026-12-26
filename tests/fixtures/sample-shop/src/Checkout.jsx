const testimonials = [
  { name: 'John Doe', text: 'Best coffee ever!', stars: 5 },
  { name: 'Jane Doe', text: 'Life changing.', stars: 5 },
];

export default function Checkout({ price }) {
  const convenienceFee = 25;
  const viewers = Math.floor(Math.random() * 20) + 5;
  return (
    <main>
      <p>{viewers} people are viewing this</p>
      <p>Total: {price + convenienceFee}</p>
      <img
        src="/beans.jpg"
        onError={(e) => { e.target.hidden = true; }}
      />
      {testimonials.map((t) => <blockquote key={t.name}>{t.text}</blockquote>)}
      <button onClick={() => fetch('/api/paymongo/checkout', { method: 'POST' })}>Continue</button>
    </main>
  );
}
