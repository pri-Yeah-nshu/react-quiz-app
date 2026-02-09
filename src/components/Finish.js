import { useQuiz } from "../context/QuizProvider";

function Finish() {
  const { points, maxPossiblePoints, highscore, dispatch } = useQuiz();
  const percentage = (points / maxPossiblePoints) * 100;
  let emoji = "🥇🎉🤦‍♂️🙆‍♂️";
  if (percentage === 100) emoji = "🥇";
  if (percentage >= 80 && percentage < 100) emoji = "🎉";
  if (percentage >= 50 && percentage < 80) emoji = "🙆‍♂️";
  if (percentage < 50) emoji = "🤦‍♂️";
  return (
    <>
      <div>
        <p className="result">
          {emoji}
          You have Scored <strong>{points}</strong> out of {maxPossiblePoints} (
          {Math.round(percentage)}%)
        </p>
        <p className="highscore">(Highscore : {highscore})</p>
      </div>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "reset" })}
      >
        Restart
      </button>
    </>
  );
}

export default Finish;
