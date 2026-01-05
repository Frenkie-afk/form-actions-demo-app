import { use, useActionState } from "react";

import { OpinionsContext } from "../store/opinions-context.js";
import Submit from "./Submit.jsx";

const formInitialState = {
  errors: null,
};

export default function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);
  const [formState, formAction] = useActionState(
    shareOpinionAction,
    formInitialState,
  );

  async function shareOpinionAction(prevFormState, formData) {
    const data = Object.fromEntries(formData);
    const { userName, title, body } = data;
    const errors = [];

    // validate userName
    if (userName.length < 2) {
      errors.push("Username must be at least 2 characters");
    }

    if (title.trim().length < 5) {
      errors.push("Title must be at least 5 characters long");
    }

    if (body.trim().length < 10 || body.trim().length > 300) {
      errors.push("Opinion must be between 10 and 300 characters long");
    }

    if (errors.length) {
      return { errors, enteredValues: { userName, title, body } };
    }

    // submit to backend
    // passed an object {username, title, body}
    await addOpinion(data); // todo: add an error if couldn't add an opinion

    return formInitialState;
  }

  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>

      <form action={formAction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input
              type="text"
              id="userName"
              name="userName"
              defaultValue={formState.enteredValues?.userName}
              required
            />
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              defaultValue={formState.enteredValues?.title}
              required
            />
          </p>
        </div>

        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea
            id="body"
            name="body"
            rows={5}
            defaultValue={formState.enteredValues?.body}
            required
          ></textarea>
        </p>

        {formState.errors && (
          <ul className="errors">
            {formState.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        )}

        <Submit />
      </form>
    </div>
  );
}
