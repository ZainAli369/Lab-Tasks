/** Label + input pair. Any extra props go straight to the <input>. */
export default function FormField({ label, name, id = name, ...inputProps }) {
  return (
    <div>
      <label className="lbl" htmlFor={id}>
        {label}
      </label>
      <input id={id} name={name} className="field" {...inputProps} />
    </div>
  );
}
