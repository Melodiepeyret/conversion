function conversion() {
    let decimal = document.getElementById("decimal");
    let binaire = document.getElementById("binaire");
    let hexadecimal = document.getElementById("hexadecimal");//creation des 3 variables

    let nbRemplis = 0;//on initialise le nombre de case remplis a 0
    if (decimal.value !== "") nbRemplis++;
    if (binaire.value !== "") nbRemplis++;
    if (hexadecimal.value !== "") nbRemplis++;//on verifie si on a remplis une case

    if (nbRemplis !== 1) {
        alert("Merci de remplir une seule case.");
        return;
    }
    if (/[a-zA-ZÀ-ÿ]/.test(decimal.value)) {
    alert("Ces caractères ne sont pas autorisées");
    return;
    }
    if (/[a-zA-ZÀ-ÿ]/.test(binaire.value)) {
    alert("Ces caractères ne sont pas autorisées");
    return;
    }
    if (decimal.value !== "") {
        conversionDecimal();//si on a mis une valeur dans la case decimal on traduis les decimaux
    } else if (binaire.value !== "") {
        conversionBinaire();//si on a mis une valeur dans la case binaire on traduis les binaires
    } else if (hexadecimal.value !== "") {
        conversionHexadecimal();//si on a mis une valeur dans la case hexadecimal on traduis les hexadecimaux
    }
}

function conversionDecimal() {
    let decimal = document.getElementById("decimal");
    let binaire = document.getElementById("binaire");
    let hexadecimal = document.getElementById("hexadecimal");
    
    let n = parseInt(decimal.value, 10);
    binaire.value = n.toString(2);//convertis en binaire
    hexadecimal.value = n.toString(16).toUpperCase();//convertis en hexadecimal
}

function conversionBinaire() {
    let decimal = document.getElementById("decimal");
    let binaire = document.getElementById("binaire");

    let hexadecimal = document.getElementById("hexadecimal");

    let n = parseInt(binaire.value, 2);
    decimal.value = n.toString(10);//convertis en decimal
    hexadecimal.value = n.toString(16).toUpperCase();//convertis en hexadecimal
}

function conversionHexadecimal() {

    let decimal = document.getElementById("decimal");
    let binaire = document.getElementById("binaire");
    let hexadecimal = document.getElementById("hexadecimal");


    let n = parseInt(hexadecimal.value, 16);
    decimal.value = n.toString(10);//convertis en decimal
    binaire.value = n.toString(2);//convertis en binaire

}

function effacer() {
    document.getElementById("decimal").value = "";
    document.getElementById("binaire").value = "";
    document.getElementById("hexadecimal").value = "";
}//vide les cases

// partie pour le jeu du morpion
const board = document.getElementById('board');//zone qui contient la grille
const message = document.getElementById('message');//zone qui contient les messages
let cells = [];// Tableau qui stocke les 9 cases du jeu
let gameOver = false;// Indique que la partie n'est pas terminée

// Créer le plateau
function createBoard() {
  board.innerHTML = '';// Vide le plateau
  cells = []; // Réinitialise le tableau des cases
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.addEventListener('click', () => playerMove(i));//quand on clique=on a joué
    board.appendChild(cell);
    cells.push(cell);
  }
}

// Joueur joue
function playerMove(index) {
  if (gameOver || cells[index].textContent !== '') return;// Empêche de jouer si la partie est finie ou la case est déjà remplie
  cells[index].textContent = 'X'; // Place un X dans la case du joueur
  if (checkWinner('X')) {
    message.textContent = "Tu as gagné ! 🎉";
    gameOver = true;
    return;
  }
  if (isDraw()) {
    message.textContent = "Match nul 😐";
    gameOver = true;
    return;
  }
  computerMove();// L’ordinateur joue après le joueur
}

// Ordinateur joue
function computerMove() {
  let emptyCells = cells.map((c, i) => c.textContent === '' ? i : null).filter(i => i !== null);//regarde quelles cases sont vides
  if (emptyCells.length === 0) return;
  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)]; // Choisit une case vide au hasard
  cells[randomIndex].textContent = 'O';//mets un 0 dans la case
  if (checkWinner('O')) {
    message.textContent = "L'ordinateur a gagné 😢";
    gameOver = true;
    return;
  }
  if (isDraw()) {
    message.textContent = "Match nul 😐";
    gameOver = true;
  }
}

// Vérifier le gagnant
function checkWinner(player) {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8], // lignes
    [0,3,6],[1,4,7],[2,5,8], // colonnes
    [0,4,8],[2,4,6]          // diagonales
  ];// Toutes les combinaisons gagnantes possibles

  return winPatterns.some(pattern => 
    pattern.every(index => cells[index].textContent === player)
  );// Vérifie si une combinaison est remplie par le même joueur
}

// Vérifier si match nul
function isDraw() {
  return cells.every(cell => cell.textContent !== '');
}

// Recommencer le jeu
function resetGame() {
  gameOver = false;
  message.textContent = '';
  createBoard();
}

// Initialiser le plateau
createBoard();
