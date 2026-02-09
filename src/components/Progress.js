import { useQuiz } from "../context/QuizProvider";

function Progress() {
  const { index, numQuestion, points, maxPossiblePoints } = useQuiz();
  return (
    <header className="progress">
      <progress></progress>
      <p>
        Questions <strong>{index + 1}</strong> / {numQuestion}
      </p>
      <p>
        <strong>{points}</strong>/ {maxPossiblePoints}
      </p>
    </header>
  );
}

export default Progress;
