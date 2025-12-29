export default function Home() {
  return (
    <main style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>AI Video Generator</h1>

      <p>Select template:</p>
      <select>
        <option>Motivational Reel</option>
        <option>Business Promo</option>
        <option>Instagram Ad</option>
      </select>

      <br /><br />

      <textarea
        placeholder="Apna prompt likho..."
        rows={4}
        style={{ width: "100%" }}
      />

      <br /><br />

      <button style={{ padding: "10px 20px" }}>
        Generate Video
      </button>
    </main>
  );
}
