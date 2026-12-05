
document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("theme-toggle");

  if (!button) return;

  button.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    button.textContent = isDark
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";

    button.setAttribute("aria-pressed", String(isDark));
  });
});
