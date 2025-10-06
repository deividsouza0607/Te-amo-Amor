
document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleciona o elemento da moeda e o texto
    const moeda = document.getElementById('moeda');
    const textoRevelado = document.getElementById('texto-revelado'); 
    
    let revelado = false; 

    // 2. Adiciona o "ouvinte" de evento para o clique
    moeda.addEventListener('click', () => {
        if (!revelado) {
            
            textoRevelado.classList.add('revelado');
            
            // ⭐️ AQUI É ONDE VOCÊ COLOCA O SEU TEXTO GRANDE
            textoRevelado.innerHTML = `
                <h3></h3>
                <p>
Amor!<br><br> 
Parabéns por mais 1 mês juntos!<br>
Nunca esqueça que te amo infinitamente, <br>
 e que sempre estou pensando <br> em você... por isso....<br><br>
              ....Pense em mim, que eu tô<br>pensando em você<br>
E me diz o que eu quero te dizer<br>
Vem pra cá, pra ver que juntos estamos<br>
E te falar mais uma vez que te amo


                </p>
                <p>
                
                    <br>
                    Att: Deivid de Souza - Seu amor forever.
                    
                </p>
            `;
            
            revelado = true;
        } else {
            // Mensagem de repetição após o texto ter sido revelado
            textoRevelado.innerHTML = " Amo Você! ";
        }
    });
});