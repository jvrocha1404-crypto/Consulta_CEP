//FUNÇÃO PRINCIPAL DO SISTEMA

function buscarCep(event){
event.preventDefault();//função que impede o recarregamento da página

//
let cep = document.getElementById("input-cep").value

document.getElementById("resultado").innerText ="carregando"
//Faz a requisição da API atráves do link
//O + cep + serve para concactar (juntar) o valor digitado dentro do link
fetch("https://viacep.com.br/ws/"+cep+"/json/")

.then(resposta => resposta.json())

.then(dados =>{
    //'dados' contém todas as informações do endereço
    if(dados.error){//se o Cep não existir ele vai dar essa mensagem
    document.getElementById("resultado").innerHTML = "<strong> Cep não encontrado </strong>"
}
    document.getElementById("resultado").innerHTML =`
    <h3>Endereço Encontrado:<h3>
    <p><strong>Rua:<strong>${dados.loradouro}<p>
    <p><strong>Bairro:<strong>${dados.bairro}<p>
    <p><strong>Cidades:<strong>${dados.localidade}<p>
    <p><strong>Estado:<strong>${dados.uf}<p>`
})

//caso perca a conexão com a internet ou falha no API
.catch(() => {
    document.getElementById("resultado").innerHTML= "Erro ao buscar cep"
})

}