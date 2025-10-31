







// Inicializando uma lista(array) alunos vazia
let alunos = [];
let soma = 0;

// Cadastro dos alunos
for (let i = 0; i < 3; i++) {
  let nome = prompt(`Digite o nome do aluno ${i + 1}`);
  let nota = parseFloat(prompt(`Digite a nota de ${nome}:`));
  alunos.push({ nome, nota });
  soma += nota;
}
// Encontrando a maior e a menor nota  
let maior = alunos[0];
let menor = alunos[0];
//  Percorrer cada aluno na lista de alunos 
for (let aluno of alunos){
  if (aluno.nota > maior.nota) maior = aluno;
  if (aluno.nota < menor.nota) menor = aluno;
 }

// Encontrando a média de notas
let media = soma / alunos.length;
// Apresentando a média da turma no console
console.log(`Média da turma: ${media.toFixed(1)}`);
// Apresentando maior nota no console
console.log(`Maior nota: ${maior.nome}  Nota: ${maior.nota.toFixed(1)}`)
// Apresentando a menor nota no console
console.log(`Menor nota: ${menor.nome} Nota: ${menor.nota.toFixed(1)}`)