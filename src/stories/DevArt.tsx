import { STORIES } from "./data";
import { SceneView } from "./parts";
import { STORY_COVERS } from "./covers";
import "./stories.css";

/**
 * Dev only (/dev/art): every story picture on one page, to check them fast.
 * Add ?story=<id> to show one story, with its cover first.
 */
export function DevArt() {
  const only = new URLSearchParams(location.search).get("story");
  const list = only ? STORIES.filter((s) => s.id === only) : STORIES;
  return (
    <div style={{ padding: 12, background: "#fff" }}>
      {list.map((s) => {
        const Cover = STORY_COVERS[s.id];
        return (
          <section key={s.id} id={s.id}>
            <h2 style={{ margin: "12px 0 6px" }}>{s.title}</h2>
            {only && Cover && (
              <div className="dev-cover" style={{ width: 300, height: 400, marginBottom: 8 }}>
                <Cover />
              </div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: only ? "1fr" : "repeat(3, 1fr)", gap: 8 }}>
              {s.parts.map((p, i) => (
                <div key={i} className="dev-scene">
                  <SceneView scene={p.scene} art={p.art} />
                  <small>
                    {i + 1}. {p.text.slice(0, 70)}…
                  </small>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
