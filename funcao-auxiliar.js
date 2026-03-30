function calcularMedia(aluno){
    let soma = 0;
    for(let i = 0; i< aluno.notas.length; i++){
        soma += notas[i];
    }
    let media = soma / notas.length;
    return media;
}

function classificar(media){
    if(media >= 7){
        return"Aprovado";
    }
     else if(media >= 5){
        return "Recuperaçao";
    }
     else{
        return "Reprovado";
    }
}


export {classificar , calcularMedia};