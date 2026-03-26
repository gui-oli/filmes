function selecionarEstilo(opcao) {
      let estilo;

      switch (opcao) {
        case 1:
          estilo = "Ação";
          break;
        case 2:
          estilo = "Comédia";
          break;
        case 3:
          estilo = "Drama";
          break;
        case 4:
          estilo = "Terror";
          break;
        case 5:
          estilo = "Ficção Científica";
          break;
        case 6:
          estilo = "Romance";
          break;
        default:
          estilo = null;
      }

      if (estilo) {
        document.getElementById("resultado").innerText =
          "Seu estilo de filme favorito é: " + estilo;
      } else {
        document.getElementById("resultado").innerText =
          "Opção inválida!";
      }
    }