import { useEffect } from "react";

function Timer({ timer, dispatch }) {
  useEffect(
    function () {
      const id = setInterval(() => dispatch({ type: "timer" }), 1000);
      return () => clearInterval(id);
    },

    [dispatch]
  );

  return (
    <div className="timer">
      {Math.floor(timer / 60) < 10 ? "0" : ""}
      {Math.floor(timer / 60)}:{timer % 60 < 10 ? "0" : ""}
      {timer % 60}
    </div>
  );
}
export default Timer;
