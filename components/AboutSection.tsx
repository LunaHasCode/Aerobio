import WindowTitle from './WindowTitle';
export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="window active glass">
      <WindowTitle id="about-title" icon="notepad">About · Notepad</WindowTitle>
      <div className="window-body">
        <p className="p-2 text-sm leading-relaxed text-slate-800">
          Heyyyy! I’m Tyler (Nicknamed Luna) and this is my small section on the web, I hate development an everything about it so go away please.
        </p>
      </div>
      <div className="status-bar"><p className="status-bar-field">about.txt</p></div>
    </section>
  );
}
