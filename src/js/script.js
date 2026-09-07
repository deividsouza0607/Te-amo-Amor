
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
Amor! ❤️

Hoje celebramos mais um mês juntos, mais um capítulo da nossa história e mais um motivo para agradecer por ter você em minha vida.

Quero que você nunca se esqueça do quanto eu te amo. Meu amor por você é infinito, verdadeiro e cresce a cada dia. Mesmo quando estamos longe, você está sempre presente nos meus pensamentos, no meu coração e em cada pequeno momento da minha vida.

Você é aquela pessoa que, sem perceber, consegue transformar um simples pensamento em um sorriso. ❤️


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
