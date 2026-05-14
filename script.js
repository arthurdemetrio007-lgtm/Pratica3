function trocar() {
  let elemento = document.getElementById("texto");
  elemento.classList.toggle("vermelho");
  elemento.innerText = "Texto alterado!";
}