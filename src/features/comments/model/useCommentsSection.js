import { useActionState, useOptimistic, useState, useTransition } from "react";
import { addCommentAction } from "../api/addCommentAction.js";

const initialActionState = { error: null };

export function useCommentsSection(initialComments = []) {
  const [comments, setComments] = useState(initialComments);
  const [text, setText] = useState("");
  const [isPending, startTransition] = useTransition();

  const [optimisticComments, addOptimistic] = useOptimistic(
    comments,
    (state, optimisticComment) => [...state, optimisticComment]
  );

  const [actionState, submitAction] = useActionState(
    async (_prevState, formData) => {
      const raw = String(formData.get("comment") ?? "");
      const value = raw.trim();

      if (!value) return { error: "Комментарий не может быть пустым." };

      try {
        const saved = await addCommentAction(value);
        setComments((prev) => [...prev, saved]);
        setText("");
        return { error: null };
      } catch (e) {
        return { error: e?.message || "Не удалось отправить." };
      }
    },
    initialActionState
  );

  function onSubmit(e) {
    e.preventDefault();

    const value = text.trim();
    if (!value) return;

    const temp = {
      id: `temp-${crypto.randomUUID()}`,
      text: value,
      createdAt: new Date().toISOString(),
      pending: true,
    };

    startTransition(() => {
      addOptimistic(temp);

      const fd = new FormData();
      fd.set("comment", value);

      submitAction(fd);
    });
  }

  return {
    text,
    setText,
    comments: optimisticComments,
    error: actionState.error,
    isPending,
    onSubmit,
  };
}
