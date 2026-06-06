const personas = [];

console.log("Conectado...");

const formulario = document.querySelector("#formulario");

function enviar_mensaje(mensaje, campo) {
    const error = document.querySelector(`#error-${campo}`);
    error.textContent = mensaje;
    setTimeout(() => {
        error.textContent = "";
    }, 3000);
}

function render_personas() {
    const listado = document.querySelector("#listado-personas");
    listado.textContent = "";

    if (personas.length === 0) {
        listado.textContent = "No hay personas en la lista";
        return;
    }

    let count_male = 0;
    let count_female = 0;
    let count_other = 0;

    personas.forEach(function (p) {
        const li = document.createElement("li");
        const classGenero = p.genero === "2" ? "bg-male" : p.genero === "1" ? "bg-female" : "bg-other";
        const genero = p.genero === "2" ? "Masculino" : p.genero === "1" ? "Femenino" : "Otro";

        if (p.genero === "1") {
            count_female++;
        } else if (p.genero === "2") {
            count_male++;
        } else {
            count_other++;
        }

        mostrar_porcentajes(count_male, count_female, count_other);

        li.classList.add(classGenero);
        li.textContent = `${p.nombre} - ${p.edad} años (${genero})`;

        listado.appendChild(li);
    });
}

function mostrar_porcentajes(male, female, other) {
    const span_male = document.querySelector('#span-male');
    const span_female = document.querySelector('#span-female');
    const span_other = document.querySelector('#span-other');

    if (personas.length === 0) {
        span_male.textContent = `0 %`;
        span_female.textContent = `0 %`;
        span_other.textContent = `0 %`;
        return;
    }

    let porc_male = male * 100 / personas.length;
    let porc_female = female * 100 / personas.length;
    let porc_other = other * 100 / personas.length;

    span_male.textContent = `${porc_male.toFixed(0)} %`;
    span_female.textContent = `${porc_female.toFixed(0)} %`;
    span_other.textContent = `${porc_other.toFixed(0)} %`;
}

formulario.addEventListener('submit', function (event) {
    event.preventDefault();
    console.log("Hice click");

    const nombre = formulario.nombre.value;
    const edad = Number(formulario.edad.value);  
    const genero = formulario.genero.value;

    console.log(nombre, edad, genero);

    let validaciones = true;

    if (nombre.trim() === "") {
        enviar_mensaje("Nombre no puede ser vacio", "nombre");
        validaciones = false;
    }

    if (edad <= 10 || isNaN(edad)) {
        enviar_mensaje("Debe ingresar un numero valido mayor que 10", "edad");
        validaciones = false;
    }

    if (genero === "0") {
        enviar_mensaje("Debe selecionar un genero", "genero");
        validaciones = false;
    }

    if (validaciones === false) {
        return;
    }

    const persona = {
        nombre,
        edad: edad,
        genero
    };

    personas.push(persona);
    alert("Se agrego una persona a la lista");

    render_personas();

    formulario.reset();
});

window.addEventListener('load', function(){
    mostrar_porcentajes();
    render_personas();
});