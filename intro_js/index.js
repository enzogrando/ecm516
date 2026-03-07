//JSON: JavaScript Object Notation
//Uma pessoa que se chama Maria, tem 21 anos e mora na Rua B , numero 50
let pessoa = {
    nome: 'Maria',
    idade: 21,
    endereçoMaria: 'Endereço maria:',
    endereço: {
        Rua: 'B',
        Numero: 50
    }
}

console.log(pessoa.nome)
console.log(pessoa['idade'])
console.log(pessoa.endereçoMaria)
console.log(pessoa.endereço)
//Uma pessoa que se chama Joao e tem 17 anos
// let pessoa = {
//     nome: 'Joao',
//     idade: 17
// }

// console.log(pessoa.nome)
// console.log(pessoa['idade'])

// const eAgora = () => {
//     let cont = 1
//     const f1 = () => console.log(cont)
//     cont++
//     const f2 = () => console.log(cont)
//     cont++
//     return {f1, f2}
// }
// const res = eAgora()
// res.f1()
// res.f2()

// function f(){
//     let nome = 'Joao'
//     function g(){
//         console.log(nome)
//     }
//     return g
// }
// const res = f()
// res()

// function f (funcao){
//     funcao()
// }
// function g(){
//     function outraFuncao(){
//         console.log('Fui criada por g')
//         return () => "A"
//     }
//     return outraFuncao()
// }
// f(1)
// const res = g()
// f(res)
// console.log(res())

// let umaFuncao = function(){
//     console.log('Fui armazenada em uma variavel')
//     return () => 'oi'
// }

// umaFuncao()
// function f(funcao){
//     funcao()
//     console.log(funcao())
// }
// f(umaFuncao())

//listas/vetores/arrays/arranjos
// const numeros = [1, 2, 3, 4]
// const res = numeros.reduce((ac, v) => ac + v)
// console.log(res)

// const nomes = ['Ana Maria', 'Antonio', 'Rodrigo', 'Cristina', 'Alex']
// const res = nomes.every(n => n.startsWith("A"))
// console.log(res)
//[A, A, R, C, A]
// const iniciais = nomes.map(function(nome){return nome.charAt(0)})
// console.log(iniciais)

// const apenasComA = nomes.filter(nome => nome.startsWith('A'))
// console.log(apenasComA)

// v1 = []
// console.log(v1.lenght)
// v1[0] = 'abc'
// console.log(v1.lenght)
// v1[10] = 2.5
// console.log(v1.lenght)
// console.log(v1)
// for(let i = 0; i < v1.lenght; i++)
//     console.log

//Funcoes
//function e arrow function

// const eAgora = a => 1
// const somar = (a, b) =>  a + b

// console.log(somar(2, 3))

// const falarOi = nome => {console.log(`Oi, ${nome}`)}
// falarOi()
// const triplo = function(n = 5){
//     return 3 * n
// }
// console.log(triplo())
// console.log(triplo(10))

// const dobro = function (n){
//     return 2 * n
// }
// console.log(dobro(6))


// function soma(a, b){
//     return a + b
// }
// const resultado = soma(2, 3)
// console.log(resultado)

// function hello(nome){
//     console.log(`Oi, ${nome}`)
// }
// hello('Maria')


//colecoes
// v1 = [10, 3] //List <Object> v1 = new ArrayList <>();
// console.log(v1.lenght)
// v1[0] = 2
// console.log(v1.lenght)
// v1[1] = "abc"
// console.log(v1.lenght)
// v1[10] = "Joao"
// console.log(v1.lenght)
// console.log(v1)
// for(let i = 0; i < v1.lenght; i++){
//     console.log(v1[i])
// }



//Operadores de comparacao por igualdade : == e ===
//Usar somente ===

// console.log(1 === '1')

// console.log(1 === 1)
// console.log(1 == 1)


//Coerção implicita e explicita
// const n1 = 2
// const n2 = '3'
// const n3 = n1 + n2
// console.log(n3)
// const n4 = n1 + Number(n2)
// console.log(n4)



// a = 2
// a.concat("b")
// console.log(a)
// console.log(typeof(a))

// console.log(a)
// console.log(typeof(a))
// a = 'abc'
// console.log(a)

// // e o var?
// NAO USE

// var c = 2
// c = 3
// console.log(c)

// var idade = 18
// console.log(`Oi, ${nome}`)
// if(idade >= 18){
//     var nome = 'Joao'
//     console.log("Parabens, " + nome + "Voce pode dirigir")
// }

// console.log('Até, ' + nome)

// //Declarando variaveis
// let a = 2
// console.log(a)
// let passouDeAno = true
// console.log(passouDeAno)
// a = 3
// console.log(a)
// let b
// console.log(b)
// b = 1.5
// console.log(typeof(b))
// console.log(b)
// b = 'abc'
// console.log(typeof(b))
// console.log(b)


// // Declarando constantes
// //em javascript
// const nome = 'José'
// console.log(nome)
// const idade = 17
// console.log(typeof(idade))

//Se fosse Java
// String nome = "José";
// nome = 1;

// console.log('Hello, World')