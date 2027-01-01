import './Background.css';

export default function Background() {
  return (
    <div className="bg-scene" aria-hidden="true">
      <div className="bg-blob bg-blob--violet" />
      <div className="bg-blob bg-blob--teal" />
      <div className="bg-blob bg-blob--rose" />
      <div className="bg-vignette" />
    </div>
  );
}
