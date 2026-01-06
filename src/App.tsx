import { useState } from "react";
import "./App.css";
// import { ProductCardData } from "./types";
import type { ProductCardData } from "./types";
import { generateProductDetails } from "./services/aiService";
export default function App() {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [cardData, setCardData] = useState<ProductCardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!productName || !category) {
      setError("Please enter product name and category");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const result = await generateProductDetails(productName, category);
      setCardData(result);
    } catch (err) {
      console.log("err", err);
      setError("Failed to generate product details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1>🤖 AI Product Card Generator</h1>

        <input
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button
          className={`generate-btn ${loading ? "loading" : ""}`}
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Details"}
        </button>

        {cardData && (
          <div className="card animate-card">
            <h2>{cardData.title}</h2>
            <p>{cardData.description}</p>

            <div className="tags">
              {cardData.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
