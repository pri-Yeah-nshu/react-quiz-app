import { createContext, useContext, useEffect, useReducer } from "react";
const QuizContext = createContext();

const SECS_PER_QUESTION = 30;
const initialState = {
  questions: [],

  // 'loading' 'error' 'ready' 'active' 'finish'
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
  highscore: JSON.parse(localStorage.getItem("highestScore")) || 0,
  timer: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return { ...state, questions: action.payLoad, status: "ready" };
    case "dataFailed":
      return { ...state, status: "error" };
    case "start":
      return {
        ...state,
        status: "active",
        timer: state.questions.length * SECS_PER_QUESTION,
      };
    case "newAnswer":
      const question = state.questions.at(state.index);

      return {
        ...state,
        answer: action.payLoad,
        points:
          action.payLoad === question.correctOption
            ? state.points + question.points
            : state.points,
      };
    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };
    case "finished":
      return {
        ...state,
        status: "finish",
        highscore:
          state.points > state.highscore ? state.points : state.highscore,

        timer: null,
      };
    case "reset":
      return {
        ...initialState,
        status: "ready",
      };
    case "timer":
      return {
        ...state,
        timer: state.timer - 1,
        status: state.timer === 0 ? "finish" : state.status,
      };
    default:
      throw new Error("Unexpected Error");
  }
}

function QuizProvider({ children }) {
  const [
    { questions, status, index, answer, points, highscore, timer },
    dispatch,
  ] = useReducer(reducer, initialState);

  const maxPossiblePoints = questions.reduce(
    (prev, cur) => prev + cur.points,
    0
  );

  const numQuestion = questions.length;

  useEffect(
    function () {
      localStorage.setItem("highestScore", JSON.stringify(highscore));
    },
    [highscore]
  );

  useEffect(function () {
    async function fetchData() {
      try {
        const res = await fetch(`http://localhost:8000/questions`);
        const data = await res.json();
        dispatch({ type: "dataReceived", payLoad: data });
      } catch (err) {
        dispatch({ type: "dataFailed" });
      }
    }
    fetchData();
  }, []);
  return (
    <QuizContext.Provider
      value={{
        questions,
        status,
        index,
        answer,
        points,
        highscore,
        timer,
        numQuestion,
        maxPossiblePoints,
        dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz() {
  const context = useContext(QuizContext);

  return context;
}

export { QuizProvider, useQuiz };
