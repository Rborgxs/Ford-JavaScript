//Feito por Ronyel Borges

let carouselArr = [];

class Carousel {
    constructor (imagem, titulo, url){
        this.imagem = imagem;
        this.titulo = titulo;
        this.url = url;
    }
      
    static Start(arr){
        if(arr){
            if(arr.length > 0){
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel._arr = arr
                Carousel.Next(); //start
                Carousel._interval = setInterval(function(){ Carousel.Next(); }, 5000);
            }       
        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static Next(){
        let paginaAtual = Carousel._arr[Carousel._sequence];

        let carouselDiv = document.getElementById("carousel");
        carouselDiv.style.backgroundImage = `url('./img/${paginaAtual.imagem}')`

        let tituloDiv = document.getElementById("carousel-title");
        tituloDiv.innerHTML = `<a href="${paginaAtual.url}">${paginaAtual.titulo}</a>`;

        Carousel._sequence = Carousel._sequence + 1;
        if (Carousel._sequence >= Carousel._size) { // Se chegar no último, zerar o sequence "contador" para começar novamente no índice 0
            Carousel._sequence = 0;
        }
    }
};
