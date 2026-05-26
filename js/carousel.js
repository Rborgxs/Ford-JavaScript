//Feito por Ronyel Borges

let carouselArr = [];

class Carousel {
    constructor (imagem, titulo, url){
        this.image = imagem;
        this.title = titulo;
        this.url = url;
    }
      
    static Start(arr){
        if(arr){
            if(arr.length > 0){
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel._arr = arr;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function(){ Carousel.Next(); }, 3500);
            }       
        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static Next(){
        Carousel._sequence++;
        if (Carousel._sequence >= Carousel._size) { // Se chegar no último, zerar o sequence "contador" para começar novamente no índice 0
            Carousel._sequence = 0;
        }

        let paginaAtual = Carousel._arr[Carousel._sequence];

        let carouselDiv = document.getElementById("carousel");
        carouselDiv.style.background = `url('./img/${paginaAtual.image}') center no-repeat`;
        carouselDiv.style.backgroundSize = 'cover';

        let tituloDiv = document.getElementById("carousel-title");
        tituloDiv.innerHTML = `<a href="${paginaAtual.url}">${paginaAtual.title}</a>`;

        document.getElementById("carousel-link").href = paginaAtual.url; // atualiza âncora

    }
    
    static Prev(){
        Carousel._sequence--
        if (Carousel._sequence < 0) {
            Carousel._sequence = Carousel._size - 1 // Se chegar no primeiro, vai para o último (3-1 = indice 2)
        }

        let paginaAtual = Carousel._arr[Carousel._sequence];
        
        let carouselDiv = document.getElementById("carousel");
        carouselDiv.style.background = `url('./img/${paginaAtual.image}') center no-repeat`;
        carouselDiv.style.backgroundSize = 'cover';
        
        let tituloDiv = document.getElementById("carousel-title");
        tituloDiv.innerHTML = `<a href="${paginaAtual.url}">${paginaAtual.title}</a>`;
        
        document.getElementById("carousel-link").href = paginaAtual.url; // atualiza âncora
    }
};

// Botões
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("botao-voltar").addEventListener("click", function() {
        Carousel.Prev();
    });
    document.getElementById("botao-proximo").addEventListener("click", function() {
        Carousel.Next();
    });
});
