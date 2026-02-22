
const students = [
  { name: "Rahul", score: 120 },
  { name: "Aman", score: 95 },
  { name: "Sneha", score: 80 },
  {name : 'Rathore' , score : 50}
];

const LeaderBoardPage = () => {
  const sorted = [...students].sort((a, b) => b.score - a.score);

  return (
    <div className="leaderboard">
      <div className="leaderboard-card">
        <h1 className="title">🏆 Leaderboard</h1>

        <div className="list">
          {sorted.map((s, i) => (
            <div key={i} className={`item rank-${i + 1}`}>
              <span className="rank">#{i + 1}</span>
              <span className="name">{s.name}</span>
              <span className="score">{s.score} pts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeaderBoardPage;