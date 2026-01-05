import { useFormStatus } from "react-dom";

export default function Submit() {
  // The useFormStatus Hook must be called from a component that is rendered inside a <form>.
  // const { pending, data, method, action } = useFormStatus();
  const { pending } = useFormStatus();

  return (
    <p className="actions">
      <button type="submit" disabled={pending}>
        {pending ? "Submitting..." : "Submit"}
      </button>
    </p>
  );
}
