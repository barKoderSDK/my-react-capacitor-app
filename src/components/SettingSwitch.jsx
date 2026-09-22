export default function SettingSwitch({ label, value, onValueChange, isLast }) {
  return (
    <label className={`setting-row ${isLast ? 'setting-row-last' : ''}`}>
      <span>{label}</span>
      <input
        type="checkbox"
        checked={value}
        onChange={(event) => onValueChange(event.target.checked)}
      />
    </label>
  );
}
