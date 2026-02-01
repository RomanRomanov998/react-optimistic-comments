export const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 640,
    background: "#fff",
    border: "1px solid #e7e7e7",
    borderRadius: 12,
    padding: 16,
  },
  title: { margin: "0 0 12px" },

  list: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 16px",
    border: "1px solid #eee",
    borderRadius: 12,
    overflow: "hidden",
  },
  item: { padding: 12, borderBottom: "1px solid #eee" },
  pending: { opacity: 0.6 },

  form: { display: "grid", gap: 10 },
  textarea: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "1px solid #d6d6d6",
    resize: "vertical",
  },
  button: (disabled) => ({
    padding: "10px 12px",
    borderRadius: 12,
    border: "none",
    background: "#111",
    color: "#fff",
    fontWeight: 700,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
  }),
  error: { color: "#b42318", fontSize: 14 },
};
