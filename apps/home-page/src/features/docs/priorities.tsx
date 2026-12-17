import { FACTORS, LABEL_GROUPS } from "../landing/scoring";

export default function Priorities() {
  return (
    <>
      <h1>How priorities are chosen</h1>
      <p>
        A deadline with a real consequence matters more than an email marked “urgent”. ChiefOS
        compares the latest information across email, calendar, chat and meetings.
      </p>
      <h2 id="factors">What counts most</h2>
      <p>These five factors determine the order. You won’t see scores in your briefing.</p>
      <table>
        <thead>
          <tr>
            <th>Factor</th>
            <th>What it means</th>
            <th>Weight</th>
          </tr>
        </thead>
        <tbody>
          {FACTORS.map(({ name, description, weight }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{description}</td>
              <td>{weight}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 id="labels">Labels on your cards</h2>
      <ul>
        {LABEL_GROUPS.map(({ source, labels }) => (
          <li key={source}>
            <strong>{source}:</strong> {labels.join(", ")}
          </li>
        ))}
      </ul>
      <p>
        If meetings overlap, ChiefOS shows both events, when they clash and a suggested next step.
      </p>
    </>
  );
}
