import * as React from 'react';
import './App.css';

function App() {
  const [message, setMessage] = React.useState<string>('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const API_BASE_URL = 'http://localhost:8000';

  const fetchMessage = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = (await response.text()) as string;
      setMessage(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>MavsAI Template</h1>
        <p>A minimal fullstack starter template</p>
      </header>

      <main className="main-content">
        <button
          className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mt-4 mb-16"
          onClick={fetchMessage}
        >
          Fetch Message
        </button>
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">Error: {error}</div>}
        {message && !loading && !error && (
          <div className="message-card">
            <h2>Message from API:</h2>
            <p className="message">{message}</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
