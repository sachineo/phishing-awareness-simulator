import { RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { quizQuestions } from '../data/quizQuestions';

const getBadge = (scorePercent) => {
  if (scorePercent <= 40) return 'Rookie Analyst';
  if (scorePercent <= 70) return 'Security Learner';
  if (scorePercent <= 90) return 'Threat Hunter';
  return 'Phishing Defense Expert';
};

function QuizCard() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [complete, setComplete] = useState(false);
  const question = quizQuestions[index];
  const progress = Math.round(((index + (answered ? 1 : 0)) / quizQuestions.length) * 100);
  const scorePercent = useMemo(
    () => Math.round((score / quizQuestions.length) * 100),
    [score],
  );

  const handleAnswer = (answer) => {
    if (answered) {
      return;
    }

    const correct = answer === question.answer;
    setAnswered({ answer, correct });

    if (correct) {
      setScore((current) => current + 1);
    }
  };

  const handleNext = () => {
    if (index === quizQuestions.length - 1) {
      setComplete(true);
      return;
    }

    setIndex((current) => current + 1);
    setAnswered(null);
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setAnswered(null);
    setComplete(false);
  };

  if (complete) {
    return (
      <section className="rounded-lg border border-cyan-300/25 bg-white/[0.06] p-6 text-center shadow-neon backdrop-blur-xl">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">Quiz Complete</p>
        <h2 className="mt-3 text-4xl font-black text-white">{scorePercent}%</h2>
        <p className="mt-3 text-xl font-bold text-lime-300">{getBadge(scorePercent)}</p>
        <p className="mt-3 text-slate-400">
          You answered {score} of {quizQuestions.length} scenarios correctly.
        </p>
        <button
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-cyan-300/50 bg-cyan-300 px-5 py-3 font-bold text-slate-950 shadow-neon hover:bg-cyan-200"
          onClick={restart}
          type="button"
        >
          <RotateCcw className="h-4 w-4" />
          Restart Quiz
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl rounded-lg border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-fuchsia-300">
            Is this phishing or safe?
          </p>
          <h2 className="mt-2 text-2xl font-black text-white">
            Scenario {index + 1} / {quizQuestions.length}
          </h2>
        </div>
        <p className="font-mono text-sm text-cyan-300">Score: {score}</p>
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full bg-gradient-to-r from-cyan-300 to-fuchsia-400" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-6 rounded-lg border border-cyan-300/15 bg-slate-950/70 p-5">
        <p className="font-mono text-xs text-slate-500">From: {question.sender}</p>
        <h3 className="mt-3 text-xl font-bold text-white">{question.subject}</h3>
        <p className="mt-4 leading-7 text-slate-300">{question.body}</p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {['Phishing', 'Safe'].map((answer) => (
          <button
            className="rounded-md border border-cyan-300/35 bg-cyan-300/10 px-5 py-4 font-bold text-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-300 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={Boolean(answered)}
            key={answer}
            onClick={() => handleAnswer(answer)}
            type="button"
          >
            {answer}
          </button>
        ))}
      </div>

      {answered && (
        <div
          className={`mt-6 rounded-lg border p-5 ${
            answered.correct
              ? 'border-lime-300/35 bg-lime-300/10 text-lime-50'
              : 'border-rose-300/35 bg-rose-300/10 text-rose-50'
          }`}
        >
          <p className="text-xl font-bold">{answered.correct ? 'Correct' : 'Incorrect'}</p>
          <p className="mt-2 leading-6">{question.explanation}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {question.redFlags.length ? (
              question.redFlags.map((flag) => (
                <span className="rounded-full border border-white/15 bg-slate-950/40 px-3 py-1 font-mono text-xs" key={flag}>
                  {flag}
                </span>
              ))
            ) : (
              <span className="rounded-full border border-white/15 bg-slate-950/40 px-3 py-1 font-mono text-xs">
                No major red flags
              </span>
            )}
          </div>
          <button
            className="mt-5 rounded-md border border-white/20 bg-white/10 px-4 py-2 font-bold text-white hover:bg-white/20"
            onClick={handleNext}
            type="button"
          >
            {index === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Scenario'}
          </button>
        </div>
      )}
    </section>
  );
}

export default QuizCard;
