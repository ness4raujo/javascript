let n1 = window.prompt("Digite N1:");
let n2 = window.prompt("Digite N2");

if(Number(n1)>n2)
{
    window.document.writeln("Número 1 é maior que númeor 2!");
}

else if (Number(n2)>n1)
{
    window.document.writeln("Número 2 é maior que número 1!");

}

else{
    window.document.writeln("Os números são iguais!");
}