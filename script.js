// muda a saudacao de acordo com a hora
function mostrarSaudacao() {
    let saudacao = document.getElementById("saudacao");

    // so a pagina inicial tem a saudacao
    if (saudacao == null) {
        return;
    }

    let hora = new Date().getHours();
    let texto;

    if (hora < 12) {
        texto = "Bom dia!";
    } else if (hora < 18) {
        texto = "Boa tarde!";
    } else {
        texto = "Boa noite!";
    }

    saudacao.textContent = texto;
}

// coloca o ano atual no rodape
function mostrarAno() {
    let ano = document.getElementById("ano");
    ano.textContent = new Date().getFullYear();
}

mostrarSaudacao();
mostrarAno();
