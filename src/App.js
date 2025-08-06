import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          <iframe data-testid="embed-iframe" src="https://open.spotify.com/embed/track/3H72U77NdC0w3m0Oj3r3DY?utm_source=generator&theme=0" width="100%" height="152" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
          Edit <code>src/App.js</code> and save to reload.
        </p>
          Don't Learn React
      </header>
    </div>
  );
}

export default App;
