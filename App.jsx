import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  const [likedQuotes, setLikedQuotes] = useState(() => {
    const saved = localStorage.getItem("likedQuotes");
    return saved ? JSON.parse(saved) : [];
  });

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://dummyjson.com/quotes/random");
      const data = await response.json();
      setQuote(data.quote);
      setAuthor(data.author);
    } catch (error) {
      setQuote("Unable to fetch quote.");
      setAuthor("");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes));
  }, [likedQuotes]);


  const toggleLike = () => {

    if (!quote || quote === "Unable to fetch quote.") return;

    const alreadyLiked = likedQuotes.find(
      (item) => item.quote === quote
    );

    if (alreadyLiked) {

      const updated = likedQuotes.filter(
        (item) => item.quote !== quote
      );
      setLikedQuotes(updated);
    } else {

      setLikedQuotes([...likedQuotes, { quote, author }]);
    }
  };


  const isLiked = likedQuotes.some(
    (item) => item.quote === quote
  );

  return (
    <div className="container">
      <div className="card">
        <h1>🌞 Daily Motivation Dashboard</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <p className="quote">"{quote}"</p>
            <p className="author">- {author}</p>
          </>
        )}

        <div className="buttons">
          <button onClick={fetchQuote} disabled={loading}>
            New Quote
          </button>

          <button onClick={toggleLike} disabled={loading}>
            {isLiked ? "Unlike 💔" : "Like ❤️"}
          </button>
        </div>

        <h3>Total Liked Quotes: {likedQuotes.length}</h3>
      </div>

      {likedQuotes.length > 0 && (
        <div className="liked-section">
          <h2>❤️ Liked Quotes</h2>

          {likedQuotes.map((item, index) => (
            <div key={index} className="liked-card">
              <p>"{item.quote}"</p>
              <small>- {item.author}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;