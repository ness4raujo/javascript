let numero = window.prompt("Digite um número:");

if (Number(numero) > 0) {
    window.document.writeln("O número é positivo");
}
else if (Number(numero) < 0) {
   window.document.writeln("O número é negativo");
}
else {
    window.document.writeln("O número é zero");
}