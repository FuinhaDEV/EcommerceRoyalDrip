document.addEventListener("DOMContentLoaded", function () {
  const imagensProduto = document.querySelectorAll(".produto-card .produto-imagem-wrap img");

  imagensProduto.forEach((imagem) => {
    const srcOriginal = imagem.currentSrc || imagem.src;
    const dataHover = imagem.dataset.imagemHover;

    function criarCandidatos(srcPrincipal) {
      const sufixos = [" copy", "-hover", "_hover", " hover", "-2", " 2"];
      const extensoes = [".webp", ".jpg", ".jpeg", ".png"];
      const candidatos = [];

      if (dataHover) candidatos.push(dataHover);

      const urlSemExtensao = srcPrincipal.replace(/\.(webp|jpe?g|png)$/i, "");
      sufixos.forEach((sufixo) => {
        extensoes.forEach((extensao) => {
          candidatos.push(`${urlSemExtensao}${sufixo}${extensao}`);
        });
      });

      return [...new Set(candidatos)];
    }

    async function encontrarImagemHover() {
      for (const candidato of criarCandidatos(srcOriginal)) {
        const carregada = await new Promise((resolve) => {
          const preloader = new Image();
          preloader.onload = () => resolve(candidato);
          preloader.onerror = () => resolve(null);
          preloader.src = candidato;
        });
        if (carregada) return carregada;
      }
      return null;
    }

    let imagemHover = null;
    let verificacaoConcluida = false;

    async function trocarImagem(novaImagem) {
      if (!novaImagem) return;

      imagem.classList.add("troca-imagem");

      setTimeout(() => {
        imagem.src = novaImagem;
        imagem.classList.remove("troca-imagem");
      }, 120);
    }

    async function ativarHover() {
      if (!verificacaoConcluida) {
        verificacaoConcluida = true;
        imagemHover = await encontrarImagemHover();
      }

      if (imagemHover && imagem.src !== imagemHover) {
        await trocarImagem(imagemHover);
      }
    }

    function desativarHover() {
      if (imagemHover) {
        trocarImagem(srcOriginal);
      }
    }

    imagem.closest(".produto-card").addEventListener("mouseenter", ativarHover);
    imagem.closest(".produto-card").addEventListener("mouseleave", desativarHover);
  });
});