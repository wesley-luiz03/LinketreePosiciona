const toast = document.getElementById("toast");
const shareBtn = document.getElementById("shareBtn");
const copyBtn = document.getElementById("copyBtn");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

async function sharePage() {
  const shareData = {
    title: "Posiciona | Links Oficiais",
    text: "Acesse os links oficiais da Posiciona Marketing Estratégico.",
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      showToast("Página compartilhada com sucesso.");
      return;
    }

    await navigator.clipboard.writeText(window.location.href);
    showToast("Link copiado para compartilhar.");
  } catch (error) {
    showToast("Não foi possível compartilhar agora.");
    console.error(error);
  }
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Link copiado com sucesso.");
  } catch (error) {
    showToast("Não foi possível copiar o link.");
    console.error(error);
  }
}

shareBtn.addEventListener("click", sharePage);
copyBtn.addEventListener("click", copyLink);

document.querySelectorAll("[data-link]").forEach((button) => {
  button.addEventListener("click", () => {
    console.log("Clique no link:", button.dataset.link);
  });
});