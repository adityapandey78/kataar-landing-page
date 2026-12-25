/** What is planned and not built, pasted up like shows to come. No date, because nobody could keep it, and nothing to press. */
export const NotHereYet = ({ posters }: { posters: readonly string[] }) => (
  <section aria-labelledby="later-title" data-stop data-rest className="night later">
    <h2 id="later-title" className="wide display">
      Not here yet
    </h2>
    <ul className="wide">
      {posters.map((poster) => (
        <li key={poster} className="display">
          {poster}
        </li>
      ))}
    </ul>
  </section>
);
