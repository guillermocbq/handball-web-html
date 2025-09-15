const jugadores = [
    {
        dorsal: 1,
        nombre: "Niklas Landin",
        img: "img/plantilla/landin.png.webp"
    },
    {
        dorsal: 3,
        nombre: "Roberto Antón",
        img: "img/plantilla/nilsson.png.webp"
    },
    {
        dorsal: 4,
        nombre: "Patrick Wiesmach",
        img: "img/plantilla/wiesmach.png.webp"
    },
    {
        dorsal: 5,
        nombre: "Sebastian Barthold",
        img: "img/plantilla/barthold.png.webp"
    },
    {
        dorsal: 7,
        nombre: "Thomas Arnoldsen",
        img: "img/plantilla/arnoldsen.png.webp"
    },
    {
        dorsal: 12,
        nombre: "Fabian Norsten",
        img: "img/plantilla/norsten.png.webp"
    },
    {
        dorsal: 13,
        nombre: "Manuel Pérez",
        img: "img/plantilla/hoxer.png.webp"
    },
    {
        dorsal: 15,
        nombre: "Jack Thurin",
        img: "img/plantilla/thurin.png.webp"
    },
    {
        dorsal: 17,
        nombre: "Martin Larsen",
        img: "img/plantilla/larsen.png.webp"
    },
    {
        dorsal: 18,
        nombre: "Manuel Maye",
        img: "img/plantilla/vlah.png.webp"
    },
    {
        dorsal: 19,
        nombre: "Kristian Bjoernsen",
        img: "img/plantilla/bjoernsen.png.webp"
    },
    {
        dorsal: 21,
        nombre: "Henrik Moellgaard",
        img: "img/plantilla/moellgaard.png.webp"
    },
    {
        dorsal: 22,
        nombre: "René Antonsen",
        img: "img/plantilla/antonsen.png.webp"
    },
    {
        dorsal: 23,
        nombre: "Buster Juul",
        img: "img/plantilla/juul.png.webp"
    },
    {
        dorsal: 24,
        nombre: "Juan Nieto",
        img: "img/plantilla/hansen.png.webp"
    },
    {
        dorsal: 25,
        nombre: "David Caramés",
        img: "img/plantilla/munk.png.webp"
    },
];


function introducirTarjetas(){
    let tarjeta = document.getElementById('fila-tarjeta');

    jugadores.map((x) => {
        tarjeta.innerHTML += `
            <div class="col-xl-3 col-sm-6 mb-5" onmouseover="mostrarEstadisticas()" onmouseleave="setDefault()">
                <div class="card">
                    <img src="${x.img}" class="card-img">
                    <div class="card-img-overlay jug d-flex align-items-end justify-content-center">
                        <h3 class="card-title mb-4">
                        ${x.nombre}
                        </h3>
                        <span class="dorsal-1">${x.dorsal}</span>
                    </div>
                </div>
            </div>
        `;
    });
    cargarHeader();
}

/*-----------------------------------------------------------------------------------------------------------------------*/
// FORMULARIOS

const alfa = new Array ('A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
                        'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 
                        'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 
                        'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
                        '9', '8', '7', '6', '5', '4', '3', '2', '1', '0');

var contador = 0;

function getCaptcha(){
    while(contador < 5){
        var randomCar = "";
    
        for(let i=0 ; i < 6 ; i++){
            randomCar += alfa[Math.floor(Math.random() * alfa.length)];
        }
    
        respuesta = prompt("¿Eres humano? Pues mete la cadena\n" +randomCar);
        contador++;

        if(respuesta == randomCar){
            return true;
        }
    }
    return false;
}

function comprobarFormulario_e(){
    bandera = getCaptcha();

    if(bandera){
        let nombre = document.getElementById('nombre_e').value;
        let telefono = document.getElementById('telefono_e').value;
        let email = document.getElementById('email_e');

        if(nombre == ""){
            alert("El nombre no puede estar vacio");
        }
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
            alert("Email no valido");
        }
        if(!/^[0-9]{9,10}$/.test(telefono)){
            alert("Teléfono no valido");
        }
    }else{
        alert("Fuera de aqui robot!!");
        let boton_e = document.getElementById('boton_e');
        boton_e.disabled = 'true';
        boton_e.innerHTML = "Boton inhabilitado";
        dedo.hidden = 'false';
    }
}

function comprobarFormulario(){

    bandera = getCaptcha();

    if(bandera){
        let nombre = document.getElementById('nombre').value;
        let telefono = document.getElementById('telefono').value;
        let email = document.getElementById('email');

        if(nombre == ""){
            alert("El nombre no puede estar vacio");
        }else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
            alert("Email no valido");
        }else if(!/^[0-9]{9,10}$/.test(telefono)){
            alert("Teléfono no valido");
        }else{
            alert("Formulario enviado :D");
        }    
    }else{
        alert("Fuera de aqui robot!!");
        let boton_e = document.getElementById('boton');
        boton_e.disabled = 'true';
        boton_e.innerHTML = "Boton inhabilitado";
    }
}

/*-----------------------------------------------------------------------------------------------------------------------*/
// INDEX

const videosIndex = [
    {
        id: 1,
        url: "https://www.youtube.com/embed/M2KhIZP350A?si=4vWQ_kHKH3RL1qmd"
    },
    {
        id: 2,
        url: "https://www.youtube.com/embed/b91OmAgyffE?si=ZRhP2r_WN9t1YD8y"
    },
    {
        id: 3,
        url: "https://www.youtube.com/embed/2nty0SJbo20?si=UG8451-nD-2SXwJs"
    },
];

function introducirVideos(){
    let tarjeta = document.getElementById('tarjeta_videos');

    videosIndex.map((x) => {
        tarjeta.innerHTML += `
        <div class="col-md-4 vcard">
            <iframe
                src= "${x.url}"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                ></iframe>
        </div>
        `;
    });
    cargarHeader();
}

/*-----------------------------------------------------------------------------------------------------------------------*/
// FOOTER & HEADER

function cargarFooter(){
    let footer = document.getElementById('footer');
    footer.innerHTML += `
            <div class="row">
            <div class="col-xl-4 mt-5">
            <div class="row">
                <a href="https://www.cruzcampo.es/" class="d-flex justify-content-center align-items-center mb-5" target="_blank">
                <img src="img/patrocinadores/cruzcampo.PNG" width="300px">
                </a>
                <a href="https://www.omegawatches.com/es-es/" class="d-flex justify-content-center align-items-center mb-5" target="_blank">
                <img src="img/patrocinadores/Omega.png" width="200px">
                </a>
                <a href="https://emea.mizuno.com/eu/es-es/home/" class="d-flex justify-content-center align-items-center" target="_blank">
                <img class="mizuno-foot" src="img/patrocinadores/mizuno.svg" width="180px">
                </a>
            </div>
            </div>
            <div class="col-xl-8 logo-footer">
            <div class="row">
                <a href="index.html">
                <img src="img/equipos/Aalborg_Handbold_logo.png" >
                </a>
            </div>
            <div class="row patrocinadores-sec mt-5">
                <div class="col-md-3 d-flex align-items-center justify-content-center">
                <a href="https://www.adidas.es/" target="_blank">
                    <img class="" src="img/patrocinadores/Logo_Adidas.png" width="100">
                </a>
                </div>
                <div class="col-md-3 d-flex align-items-center justify-content-center">
                <a href="https://www.johnniewalker.com/es-es/" target="_blank">
                    <img src="img/patrocinadores/johnnie-walker-logo.png" width="190">
                </a>
                </div>
                <div class="col-md-3 d-flex align-items-center justify-content-center">
                <a href="https://www.bancosantander.es/particulares" target="_blank">
                    <img src="img/patrocinadores/santander-logo.png" width="250">
                </a>
                </div>
                <div class="col-md-3 d-flex align-items-center justify-content-center">
                <a href="https://www.eurohandball.com/en/" target="_blank">
                    <img src="img/patrocinadores/EHF_Logo.png" width="90">
                </a>
                </div>
            </div>
            <div class="row patrocinadores-sec mt-2">
                <div class="col-md-3 d-flex align-items-center justify-content-center">
                <a href="https://ronbarcelo.com/" target="_blank">
                    <img src="img/patrocinadores/ron-barcelo-logo.png" width="130">
                </a>
                </div>
                <div class="col-md-3 d-flex align-items-center justify-content-center">
                <a href="https://www.decathlon.es/es/" target="_blank">
                    <img src="img/patrocinadores/Decathlon_Logo.png" width="170"">
                </a>                
                </div>
                <div class="col-md-3 d-flex align-items-center justify-content-center">
                <a href="https://www.thenorthface.es/" target="_blank">
                    <img src="img/patrocinadores/north-face.png" width="140">
                </a>                
                </div>
                <div class="col-md-3 d-flex align-items-center justify-content-center">
                <a href="https://ehfcl.eurohandball.com/men/2023-24/" target="_blank">
                    <img src="img/patrocinadores/EHF_CL_Logo.png" width="140">
                </a>                
                </div>
            </div>
            </div>
        </div>
        <div class="row mt-5 fondo-condiciones links">
            <div class="col-md-6">
            <a href="mailto:carreroguille@gmail.com">balonmanoAalborg@info.com</a>
            </div>
            <div class="col-md-6">
            <div class="d-flex justify-content-end me-2 gap-3">
                <a href="#">Autor</a>
                <a href="#">Notas Legales</a>
            </div>
            </div>
        </div>
        `;
}

function cargarHeader(){
    let header = document.getElementById('header');
    header.innerHTML += `
        <div class="row">
            <div class="col-6 d-flex">
                <a href="https://www.eurohandball.com/en/" target="_blank">
                    <img src="img/patrocinadores/EHF_Logo.png"/>
                </a>
                <a href="https://tophaandbold.dk/stillinger/herreligaen" target="_blank">
                    <img src="img/patrocinadores/Herre_Handbold_Ligaen_logo.png"/>
                </a>                    
            </div>
            <div class="col-6 d-flex justify-content-end">
                <a href="https://www.instagram.com/aalborghaandbold/?hl=da" target="_blank">
                    <img src="img/logos/instagram.png" />
                </a>
                <a href="https://www.facebook.com/aalborghaandbold" target="_blank">
                    <img src="img/logos/facebook.png" />
                </a>
                <a href="https://www.youtube.com/@HomeofHandball/videos" target="_blank">
                    <img src="img/logos/youtube.png" />
                </a>
                <a href="https://www.tiktok.com/@aalborghaandbold" target="_blank">
                    <img src="img/logos/tik-tok.png" />
                </a>                   
            </div>
        </div>   
    `;
    cargarFooter();
}
















