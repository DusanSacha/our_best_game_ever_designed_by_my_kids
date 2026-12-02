import Game from './Game.jsx';

export default function App() {
  return (
    <div className="app">
      <h1>Best Game Ever</h1>
      <Game />
      <p className="help">
        ← → move &nbsp;·&nbsp; ↑ jump &nbsp;·&nbsp; ↓ crouch / climb down ladder &nbsp;·&nbsp; Space shoot &nbsp;·&nbsp; Q / 1–9 switch item &nbsp;·&nbsp; E grab / use &nbsp;·&nbsp; Enter restart
      </p>
    </div>
  );
}
