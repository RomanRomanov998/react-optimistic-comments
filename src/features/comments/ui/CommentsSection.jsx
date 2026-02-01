import { useCommentsSection } from "../model/useCommentsSection.js";
import { styles } from "../styles/commentsSection.styles.js";

export default function CommentsSection() {
  const { text, setText, comments, error, isPending, onSubmit } =
    useCommentsSection([
      { id: "1", text: "Первый комментарий", createdAt: new Date().toISOString() },
    ]);

  const disabled = isPending || !text.trim();

  return (
    <div style={styles.page}>
      <section style={styles.card}>
        <h2 style={styles.title}>Комментарии</h2>

        <ul style={styles.list}>
          {comments.map((c) => (
            <li key={c.id} style={styles.item}>
              <span>{c.text}</span>
              {c.pending ? <span style={styles.pending}> (отправляется…)</span> : null}
            </li>
          ))}
        </ul>

        <form onSubmit={onSubmit} style={styles.form}>
          <textarea
            name="comment"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Напиши комментарий…"
            rows={4}
            style={styles.textarea}
          />

          <button type="submit" disabled={disabled} style={styles.button(disabled)}>
            {isPending ? "Отправка…" : "Отправить"}
          </button>

          {error ? <div style={styles.error}>{error}</div> : null}
        </form>
      </section>
    </div>
  );
}
