"use strict";

function copy_text(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => console.log("Текст скопирован в буфер"))
    .catch((error) => console.error("Ошибка копирования:", error));
}
