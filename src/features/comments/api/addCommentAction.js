export async function addCommentAction(text) {
  const delay = 400 + Math.floor(Math.random() * 600);
  await new Promise((r) => setTimeout(r, delay));

  if (Math.random() < 0.3) {
    throw new Error("Ошибка отправки. Попробуй ещё раз.");
  }

  return {
    id: crypto.randomUUID(),
    text,
    createdAt: new Date().toISOString(),
  };
}
