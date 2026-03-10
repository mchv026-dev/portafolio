// Funcion que aplica el estilo a la opcion seleccionada en el menu y quita la previamnete seleccionada
function seleccionar(link){
    var opciones = document.querySelectorAll('#links a');
    opciones[0].className = "";
    opciones[1].className = "";
    opciones[2].className = "";
    opciones[3].className = "";
    opciones[4].className = "";
    link.className = "seleccionado";

    //hacemos desaparecer el menu una vez que se ha seleccionado una opcion en el modo responsivo
    var x = document.getElementById("nav");
    x.className = "";
}

// Funcion que muestra el menu responsive
function responsiveMenu(){
    var x = document.getElementById("nav");
    if(x.className===""){
        x.className = "responsive";
    }else{
        x.className = "";
    }
}

// Detecto el scrolling para aplicar la animacion de las barras de habilidades
window.onscroll = function(){
    efectoHabilidades()
};

// Funcion que aplica la animacion de la barra de habilidades
function efectoHabilidades(){
    var skills = document.getElementById("skills");
    var distancia_skills = window.innerHeight-skills.getBoundingClientRect().top;
    if(distancia_skills >=300){
        document.getElementById("html").classList.add("barra-progreso1");
        document.getElementById("js").classList.add("barra-progreso2");
        document.getElementById("db").classList.add("barra-progreso3");
        document.getElementById("ps").classList.add("barra-progreso4");
    }
}










/*const botonTema = document.querySelector("#btn-color");
botonTema.addEventListener("click",()=>{
    document.body.style.backgroundColor = "midnightblue";
})*/

/*

function crearContadorDeProyectos(){
    let contador = inicial;
    return{
        incrementar: function(){
            contador++;
            return `Ahora tienes ${contador} proyectos. `
        },
        obtenerTotal: () => contador //funcion flecha para obtener el valor actual
    };
}

const miContador = crearContadorDeProyectos(4);
console.log(miContador.incrementar()); // ahora tines 5 proyectos
console.log(miContador.contador); //undifened no se puede acceder directamente

//otro ejemplo
function crearRastreador(){
    let conteo = 0;
    return function(){
        conteo++;
        return `has intentado ver los proyectos ${conteo}`;
    };
}


const misProyectos = [
    {nombre: "E-commerce", techs: ["React", "Node.js"]},
    {nombre: "E-commerce", techs: ["React", "Node.js"]},
    {nombre: "E-commerce", techs: ["React", "Node.js"]},
];

const stackStats = misProyectos
                    .flatMap(p=> p.techs)
                    .reduce((acc, techs) =>{
                        acc[techs] = (acc[techs] || 0) +1;
                        return acc;
                    });
console.log

// como llamar a una API

*/

/// modularidad
// controlador de interfaz

/*
 
const UI = {
    cuerpo: document.body,
 
    alternarColor: function() {
        const esOscuro = this.cuerpo.style.backgroundColor === "black";
        this.cuerpo.style.backgroundColor = esOscuro ? "white" : "black";
        this.cuerpo.style.color = esOscuro ? "black" : "white";
    },
    irAseccion: function(id) {
        document.getElementById(id).scrollIntoView({ behavior: "smooth" }); }
 
};
botonTema.addEventListener("click", () => UI.alternarColor());
*/


// delegacion  de  eventos: un solo listener para todo el contenedor de proyectos

/*
const contenedor = document.getElementById("servicios");
 
contenedor.addEventListener("click", function(evento){
 // .target el elemento que fue clikeado .closest busca el padre mas cercano que coincida con el selector dado
    const tarjeta = evento.target.closest(".servicio");
    if(tarjeta){
        alert ("Haz hecho clic en un proyecto: " + tarjeta.querySelector("h3").innerText);
    }
 
});

*/