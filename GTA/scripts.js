let nome= document.querySelector(".nome");
let personagem= document.querySelector(".personagem");

function escolherPersonagem(nomePersonagem, imagemPersonagem, cor){
nome.innerHTML= nomePersonagem
personagem.src= imagemPersonagem
nome.style.color = cor
}

function lerfoto(foto){
let leitor = new FileReader()
leitor.readAsDataURL(foto.files[0])
leitor.onload = async function(){
   let desenho =  await puter.ai.txt2img("Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente, sem chão e sem sombra.", 
        {
            model: "gpt-image-2.5-flare",
            provider: "openai",
            input_image: leitor.result,
            quality: "medium"
        })

escolherPersonagem('Você', desenho, '#7e0850')

}



 
}


