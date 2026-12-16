// This is now a script that picks randomly from a list of texts and shows up in index.html every time it refreshes
const phrasesenglish = ["Patient is the night",
    "How I long to see her face now...",
    "Soldiers they will come, soldiers they will go",
    "They gave the penguin a hammer but never once a screwdriver",
    "Time's a gentle stream, longer than it seems",
    "A hopeless end fitting for this tale... I'm loving it",
    "The hate that drove us far from home will drag the living back",
    "Along the shore the cloud waves break",
    "It's a graceless dance of Epithets",
    "And the nice, the wise, the eccentric and insane",
    "[Insert Motivational/Random/Snobby Phrase Here]",
    "Місто оповила заметіль. Мій крок закутаний в тумані.",
    "Go and listen to Amanda Jayne!",
    "I miss Lavender Candles",
    "Where did Wiremux vanish to?",
    "Cause you're my chocolate-covered strawberry.<br>Cause you're my piping hot pastry.<br>You exquisitely sweet cuisine.",
    "Can you hear the call?",
    "What's the point in building empty empires, now?",
    "Lie to me, let's play make believe, let's have one last dance before... I... Go...",
    "We're here because we're here",
    "Liars always show their hand, it's you who won't believe them",
    "Fact: There's 22 English phrases"]

    
const phrasesspanish = ["Paciente es la noche",
    "Nos encontraremos una vez mas en ese extraño lugar...",
    "¿Recuerdan a desmotivaciones.es?",
    "Las sombras se alargan en Carcosa",
    "[Inserte Frase Motivacional/Aleatoria/Pretenciosa Aqui]",
    "Бладаєм від ночі. Вітер нас співає з ніч.",
    "Voy a tirar estas piedras sobre las aguas de esta tierra y más tardar llegaran fuera de aquí",
    "Si lo hacemos ahora jamas se nos acabara el tiempo!",
    "Alice fact: Mi artista musical favorito es Amanda Jayne",
    "No estoy seguro de que poner en las frases en español... No leo muchas cosas en español",
    "Liento el tiempo va, no ves el final",
    "Mademoiselle de Armentieres, parlez-vous?",
    "Facto: Hay 13 frases en Español en este momento"]

    //----------------------------

const randomPhrase = document.querySelector('[extraphrases="RANDOMPHRASE"]'); // This one gets the element with that attribute attached to it and stores it as randomPhrase

// Some stuff borrowed from localizationHandler, finally understood it
// The following it's just debugging and the initial phrase
const arlengthen = phrasesenglish.length;
const arlengthes = phrasesspanish.length;
const randomPhraseNumber = Math.floor(Math.random() * arlengthen); // We get a random number, used to have a +1
const selectedPhrase = phrasesenglish[randomPhraseNumber]; // We map that number to one of the values in our list
console.log(randomPhraseNumber); //And two logs, which show up
console.log(selectedPhrase);


link.forEach(el => {
    el.addEventListener('click', (e) => { //Everytime we click the elements this runs
        e.preventDefault(); // e is for event, forgot what this does but I think it makes it so the page doesn't reload when you click an element

        const attr = el.getAttribute('language'); // This is where we store the language we get from "el"
        

        // It took me a rather long time to arrive to the conclusion that an if would be better suited for this and that you cannot concatenate a string to a variable and expect it to act like a variable
        if (attr == "english"){
            const audioEN = new Audio('assets/audio/JingleEN.mp3');
            audioEN.volume = 0.02;
            audioEN.play();
            const randomPhraseNumber = Math.floor(Math.random() * arlengthen); // Change this, remember it starts counting from [0]
            const selectedPhrase = phrasesenglish[randomPhraseNumber];
            randomPhrase.innerHTML = selectedPhrase; 
        }else{
            const audioES = new Audio('assets/audio/JingleES.mp3');
            audioES.volume = 0.01;
            audioES.play();
            const randomPhraseNumber = Math.floor(Math.random() * arlengthes);
            const selectedPhrase = phrasesspanish[randomPhraseNumber];
            randomPhrase.innerHTML = selectedPhrase; 
        }

    });
});



randomPhrase.innerHTML = selectedPhrase; // Then the content of the element (randomPhrase) is set to- OHHHH! The rubber ducky method works, I had selectedPhrase.RANDOMPHRASE for some reason