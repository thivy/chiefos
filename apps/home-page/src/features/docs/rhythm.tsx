import { AFTERNOON_ANSWERS, MORNING_ANSWERS } from "../landing/rhythm";

export default function Rhythm() {
  return (
    <>
      <h1>Morning and afternoon</h1>
      <p>
        Ask for a brief whenever you need it. With a <a href="?topic=chief-os-schedule">schedule</a>
        , the same conversation can do this twice a day. The times below are defaults in your local
        time zone.
      </p>
      <h2 id="morning">7 am · Morning brief</h2>
      <ul>
        {MORNING_ANSWERS.map((answer) => (
          <li key={answer}>{answer}</li>
        ))}
      </ul>
      <h2 id="afternoon">4 pm · Afternoon recap</h2>
      <ul>
        {AFTERNOON_ANSWERS.map((answer) => (
          <li key={answer}>{answer}</li>
        ))}
      </ul>
      <h2 id="open-work">Unfinished work</h2>
      <p>
        An open task stays in your OneDrive list even if nobody sends another message. In the
        <a href="?topic=app"> briefing app</a>, look under <strong>Other Tasks</strong> for work
        without a new update.
      </p>
    </>
  );
}
