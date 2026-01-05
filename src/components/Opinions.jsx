import { use } from "react";

import { OpinionsContext } from "../store/opinions-context.js";
import Opinion from "./Opinion.jsx";

export default function Opinions() {
  const { opinions } = use(OpinionsContext); // useContext new feature

  return (
    <div id="opinions">
      <h2>User Opinions</h2>
      {opinions && (
        <ul>
          {opinions.map((opinion) => (
            <li key={opinion.id}>
              <Opinion opinion={opinion} />
            </li>
          ))}
        </ul>
      )}

      {!opinions && (
        <p>No opinions found. Maybe share your opinion on something?</p>
      )}
    </div>
  );
}
