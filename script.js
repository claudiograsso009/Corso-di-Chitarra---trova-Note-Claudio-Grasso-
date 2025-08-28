// Brano: mi sol si re fa fa la do mi
const brano = ['Mi', 'Sol', 'Si', 'Re', 'Fa', 'Fa', 'La', 'Do', 'Mi'];

// Associa ogni nota a un array di immagini
const noteImages = {
  Do: ['Do.png'],
  Re: ['Re.png'],
  Mi: ['Mi.png', 'Mi1.png'],
  Fa: ['Fa.png', 'Fa1.png'],
  Sol: ['Sol.png'],
  La: ['La.png'],
  Si: ['Si.png']
};

const staff = document.getElementById('note');
const optionsDiv = document.getElementById('options');
const feedbackDiv = document.getElementById('feedback');
const scoreDiv = document.getElementById('score');

let score = 0; // contatore risposte corrette consecutive
let noteHistory = {}; // tiene traccia di quante volte ogni nota è stata mostrata

function pickNote() {
  // sceglie una nota casuale dal brano
  const randomIndex = Math.floor(Math.random() * brano.length);
  const note = brano[randomIndex];
  const images = noteImages[note];

  // indice immagine per ciclaggio
  if (!noteHistory[note]) noteHistory[note] = 0;
  const imageIndex = noteHistory[note] % images.length;
  noteHistory[note]++;

  staff.innerHTML = `<img src="${images[imageIndex]}" alt="${note}">`;

  generateOptions(note);
}

// Genera pulsanti con la nota corrente sempre presente
function generateOptions(currentNote) {
  optionsDiv.innerHTML = '';
  const notes = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const otherNotes = notes.filter(n => n !== currentNote);
  const randomNotes = otherNotes.sort(() => 0.5 - Math.random()).slice(0, 3);
  const options = [currentNote, ...randomNotes].sort(() => 0.5 - Math.random());

  options.forEach(note => {
    const btn = document.createElement('button');
    btn.textContent = note;
    btn.addEventListener('click', () => checkAnswer(note));
    optionsDiv.appendChild(btn);
  });
}

// Controlla la risposta selezionata
function checkAnswer(note) {
  const currentImg = staff.querySelector('img');
  const currentNote = currentImg.alt;

  if (note === currentNote) {
    feedbackDiv.textContent = 'Risposta Corretta!';
    feedbackDiv.style.color = '#28a745';
    score++;
  } else {
    feedbackDiv.textContent = 'Risposta Errata!';
    feedbackDiv.style.color = '#dc3545';
    score = 0;
  }

  scoreDiv.textContent = `Punteggio: ${score}`;

  setTimeout(() => {
    feedbackDiv.textContent = '';
    pickNote();
  }, 1000);
}

// Inizializza
pickNote();
scoreDiv.textContent = `Punteggio: ${score}`;
