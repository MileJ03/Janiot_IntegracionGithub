
const jokes = 
[
    "¿Por qué se separaron los dos métodos de Java? Porque discutían constantemente",
    "¿Por qué quebró el servidor perimetral? Porque se agotó la caché",
    "¿Cuántos desarrolladores se necesitan para cambiar una bombilla? Ninguno. Es un problema de hardware.",
    "¿Por qué se disolvieron las clases particulares? Porque nunca se vieron.",
    "¿Por qué el desarrollador de Java les enseñó a sus hijos pequeños sobre las comillas simples? Porque forjan el carácter.",
    "¿Por qué los programadores confunden la Navidad con Halloween? Porque el 31 de octubre es lo mismo que el 25 de diciembre",
    "¿Por qué la mayoría de los programadores de Java usan gafas? Porque no ven bien.",
    "¿Cuál es el primer paso para comprender la recursión? Para comprender la recursión, primero debes comprender la recursión.",
    "¿Por qué renunció a su trabajo el desarrollador de Java? Porque no entendía los arrays.",
    "¿Qué ocurre cuando los desarrolladores hacen una pregunta tonta? Les ponen una norma ANSI ridícula."
];

let currentJokeIndex = 0; 

const jokeDisplay = document.getElementById('joke-display');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');


function updateJokeDisplay() 
{
    if (currentJokeIndex >= 0 && currentJokeIndex < jokes.length)
    {
        jokeDisplay.textContent = jokes[currentJokeIndex];
    } 
    else 
    {
        jokeDisplay.textContent = "Error: No se encontró el chiste.";
    }
}

function showNextJoke() 
{
    currentJokeIndex++;
    if (currentJokeIndex >= jokes.length) 
    {
        currentJokeIndex = 0;
    }
    updateJokeDisplay();
}

function showPrevJoke() 
{
    currentJokeIndex--;
    if (currentJokeIndex < 0) 
    {
        currentJokeIndex = jokes.length - 1;
    }
    updateJokeDisplay();
}

if (jokeDisplay) 
{
    updateJokeDisplay();
    nextButton.addEventListener('click', showNextJoke);
    prevButton.addEventListener('click', showPrevJoke);
}