import { useState, useEffect } from 'react';
import './App.css';

function App() {

  // boolean for starting the game
  const [startGame, setStartGame] = useState(false);
  // deck
  const [deck, setDeck] = useState([]);
  // stack
  const [stack, setStack] = useState([]);
  // grid
  const [grid, setGrid] = useState([]);
  // suit piles
  const [suitPiles, setSuitPiles] = useState({
    'spades' : [],
    'hearts' : [],
    'clubs' : [],
    'diamonds' : []
  });
  // card from suit pile being added to grid
  const [fromSuitPile, setFromSuitPile] = useState(null);
  // object for highlighting suit piles
  const [highlightSuits, setHighlightSuits] = useState({
    'spades' : false,
    'hearts' : false,
    'clubs' : false,
    'diamonds' : false
  });
  // boolean for if game is won
  const [gameWon, setGameWon] = useState(false);



























  // function for handling start button click
  const handleStartClick = () => {

    // make the deck
    setDeck(makeShuffledDeck());

    // set the suit piles again
    setSuitPiles({
      'spades' : [],
      'hearts' : [],
      'clubs' : [],
      'diamonds' : []
    });

    // set stack
    setStack([]);

    // set startGame to true
    setStartGame(true);

    // set game won to false
    setGameWon(false);
  }

  // function for handling quit button click
  const handleQuitClick = () => {
    setStartGame(false);
  }

  // function for initialising the deck and shuffling it
  const makeShuffledDeck = () => {

    // array for suit names and the deck
    let suits = ['spades', 'hearts', 'clubs', 'diamonds'];
    let deck = [];

    // make an ordered set of 52 playing cards
    for (let i = 0; i < suits.length; i++) {

      // define suit color
      let suitColor = i % 2 === 0 ? "black" : "red";

      for (let j = 1; j < 14; j++) {
        if (j === 1) {
          deck.push({
            suit : suits[i],
            name : 'ace',
            value : j,
            flipped : false,
            img : `/-${suits[i]}-ace.png`,
            suitColor : suitColor
          });
        } else if (j === 11) {
          deck.push({
            suit : suits[i],
            name : 'jack',
            value : j,
            flipped : false,
            img : `/-${suits[i]}-jack.png`,
            suitColor : suitColor
          });
        } else if (j === 12) {
          deck.push({
            suit : suits[i],
            name : 'queen',
            value : j,
            flipped : false,
            img : `/-${suits[i]}-queen.png`,
            suitColor : suitColor
          });
        } else if (j === 13) {
          deck.push({
            suit : suits[i],
            name : 'king',
            value : j,
            flipped : false,
            img : `/-${suits[i]}-king.png`,
            suitColor : suitColor
          });
        } else {
          deck.push({
            suit : suits[i],
            name : `${j}`,
            value : j,
            flipped : false,
            img : `/-${suits[i]}-${j}.png`,
            suitColor : suitColor
          });
        }
      }
    }

    // shuffle the deck
    for (let i = deck.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[k]] = [deck[k], deck[i]]; // Swap
    }

    // return shuffled deck
    return deck;
  }

  // function for moving cards to a new column
  const moveCardsToNewColumn = (prevColIndex, cardIndex, newColIndex) => {
    // function that moves cards to a new column, which is executed when either a king and the cards below
    // can move to an empty column, or if a block of card(s) can move to a different column

    // define temporary grid
    let tmpGrid = [...grid];

    // define the card(s) that will move to new column
    let cardsToMove = tmpGrid[prevColIndex].slice(cardIndex, );

    // remove card(s) from previous column
    tmpGrid[prevColIndex] = tmpGrid[prevColIndex].slice(0, cardIndex);

    // add cards to be moved to new column (index of newColIndex)
    tmpGrid[newColIndex].push(...cardsToMove);

    // flip the next card in previous column if there is still a card remaining
    if (tmpGrid[prevColIndex].length) {
      tmpGrid[prevColIndex][tmpGrid[prevColIndex].length -1].flipped = true;
    }

    // set grid
    setGrid(tmpGrid);
  }

  // function for moving a card to a suit pile
  const moveCardToSuitPile = (cardReplica, cardIndex, columnIndex) => {
    // function that moves a card from a column in the grid to a suit pile. Executes when it is possible for the card
    // to be moved to a new suit pile

    if (cardIndex === null && columnIndex === null) {
      // this card has come from the stack

      // add this card to the suit pile
      let tmpSuitPiles = {...suitPiles};
      tmpSuitPiles[cardReplica.suit].push(cardReplica);

      // set suit piles
      setSuitPiles(tmpSuitPiles);

      // set stack (get rid of last card from stack)
      setStack((prev) => (
        prev.slice(0,prev.length-1)
      ));
    } else {
      // this card has come from the grid

      // add this card to the suit pile
      let tmpSuitPiles = {...suitPiles};
      tmpSuitPiles[cardReplica.suit].push(cardReplica);

      // remove this card from the grid
      let tmpGrid = [...grid];
      tmpGrid[columnIndex] = tmpGrid[columnIndex].slice(0, cardIndex);

      // flip the next card in the column if there is still a card remaining
      if (tmpGrid[columnIndex].length) {
        tmpGrid[columnIndex][tmpGrid[columnIndex].length -1].flipped = true;
      }

      // set suit piles
      setSuitPiles(tmpSuitPiles);

      // set grid
      setGrid(tmpGrid);
    }
  }

  // function for handling grid card click
  const handleGridCardClick = (columnIndex, cardIndex) => {
    console.log(`The card you have clicked is card ${cardIndex} in column ${columnIndex}`);

    if (fromSuitPile) {

      if (
        grid[columnIndex][cardIndex].value === fromSuitPile.value + 1 &&
        grid[columnIndex][cardIndex].suitColor !== fromSuitPile.suitColor
        // suit value is 1 less than grid card value &&
        // they are opposite colors
      ) {

        // set fromSuitPile flipped to true
        fromSuitPile.flipped = true;

        // add fromSuitPile card to this column
        let tmpGrid = [...grid];
        tmpGrid[columnIndex].push(fromSuitPile);

        // remove fromSuitPile card from its suit pile
        let tmpSuitPiles = {...suitPiles};
        tmpSuitPiles[fromSuitPile.suit] = tmpSuitPiles[fromSuitPile.suit].slice(0, tmpSuitPiles[fromSuitPile.suit].length-1);

        // set grid
        setGrid(tmpGrid);

        // set suit piles
        setSuitPiles(tmpSuitPiles);
      } else {
        alert("the card you have selected cannot go there");
      }

      // return back to false for suit stuff
      setFromSuitPile(null);
      setHighlightSuits({
        'spades' : false,
        'hearts' : false,
        'clubs' : false,
        'diamonds' : false
      });
    }
    
    // make replica of current card
    let cardReplica = {...grid[columnIndex][cardIndex]};
    console.log(cardReplica);
    
    // check if the card can go on to a suit pile
    if (
      (suitPiles[cardReplica.suit].length === 0 && cardReplica.value === 1) || 
      (suitPiles[cardReplica.suit].length && suitPiles[cardReplica.suit][suitPiles[cardReplica.suit].length-1].value === cardReplica.value-1 && cardIndex === grid[columnIndex].length-1)
      ) {
      // if the suit pile is empty and the current card is an ace (value of 1) OR
      // if the current card can go on to the suit pile as it is the next card up in value and is the bottom card of the column it sits in

      // move the card to the relevant suit pile
      moveCardToSuitPile(cardReplica, cardIndex, columnIndex);

    } else if (cardReplica.name === 'king' && cardIndex > 0) {
      // if the card is a king && is not the first card in it's column

      // define target column index
      let targetColumn = columnIndex === 6 ? 0 : columnIndex + 1;

      // loop through each column left to right
      while (targetColumn !== columnIndex) {

        if (grid[targetColumn].length === 0) {
          // we have found an empty column to move to

          // move cards to new column
          moveCardsToNewColumn(columnIndex, cardIndex, targetColumn);

          // set targetColumn = columnIndex to end the while loop
          targetColumn = columnIndex;

        } else {
          // increment targetColumn to the next column
          targetColumn = targetColumn === 6 ? 0 : targetColumn + 1;
        }
      }
    } else {
      // check if the card(s) can move to another column

      // define target column index, targetColumn
      let targetColumn = columnIndex === 6 ? 0 : columnIndex + 1;

      // loop through each column from left to right
      while (targetColumn !== columnIndex) {

        // if current column has a card and current card is 1 less than bottom target column card and they are different suit color
        if (
          grid[targetColumn].length && 
          grid[targetColumn][grid[targetColumn].length-1].value === cardReplica.value + 1 && 
          grid[targetColumn][grid[targetColumn].length-1].suitColor !== cardReplica.suitColor) {

          // move cards to new column
          moveCardsToNewColumn(columnIndex, cardIndex, targetColumn);

          // set targetColumn = columnIndex to end the while loop
          targetColumn = columnIndex;
        } else {
          // increment targetColumn to the next column
          targetColumn = targetColumn === 6 ? 0 : targetColumn + 1;
        }
      }
    }  
  }

  // function for handling deck click
  const handleDeckClick = () => {
    if (deck.length) {
      // define the card at top of deck
      let topDeckCard = {...deck[0]};

      // move top card from deck to stack
      setStack((prev) => (
        [
          ...prev,
          topDeckCard
        ]
      ));

      // get rid of top card from deck
      setDeck((prev) => (
        prev.slice(1, )
      ));

    } else if (stack.length) {
      // define temporary stack
      let tmpStack = [...stack];

      // set deck to temporary stack
      setDeck(tmpStack);

      // set stack back to empty array
      setStack([]);
    }
  }

  // function for handling stack click
  const handleStackClick = () => {
    // function executes when stack is clicked and has at least 1 card

    // get last card of the stack
    let cardReplica = {...stack[stack.length-1]};

    // check if the card can go on to a suit pile
    if (
      (suitPiles[cardReplica.suit].length === 0 && cardReplica.value === 1) || 
      (suitPiles[cardReplica.suit].length && suitPiles[cardReplica.suit][suitPiles[cardReplica.suit].length-1].value === cardReplica.value-1)
    ) {
      // if the suit pile is empty and the current card is an ace (value of 1) OR
      // if the current card can go on to the suit pile as it is the next card up in value

      // move card to suit pile, cardIndex = null, columnIndex = null
      moveCardToSuitPile(cardReplica, null, null);
    } 
    // see if there is a column available to add card to
    else {
      // loop through columns
      for (let targetColumn = 0; targetColumn < 7; targetColumn++) {
        // if we find a suitable column for the current card OR
        // if the card is a king and we find an empty column
        if (
          (grid[targetColumn].length && grid[targetColumn][grid[targetColumn].length-1].value === cardReplica.value + 1 && grid[targetColumn][grid[targetColumn].length-1].suitColor !== cardReplica.suitColor) ||
          (cardReplica.name === "king" && grid[targetColumn].length === 0)
          ) 
        {
          // make flipped value true for the card
          cardReplica.flipped = true;

          // add the card to this column
          let tmpGrid = [...grid];
          tmpGrid[targetColumn].push(cardReplica);

          // set stack
          setStack((prev) => (
            prev.slice(0, prev.length-1)
          ));

          // set grid
          setGrid(tmpGrid);

          // make targetColumn greater than 6 to end the for loop
          targetColumn = 7;
        }
      }
    }
  }

  // function for handling suit pile click
  const handleSuitPileClick = (suitName) => {

    let tmpHighlightSuits = {...highlightSuits};
    tmpHighlightSuits[suitName] = true;

    // highlight the current suit pile just clicked
    setHighlightSuits(tmpHighlightSuits);

    // set fromSuitPile card
    setFromSuitPile({...suitPiles[suitName][suitPiles[suitName].length-1]});
  }

  // function for handling empty column click
  const handleEmptyColumnClick = (columnIndex) => {
    // only executes when empty column is clicked && player has chosen card from suit pile
    if (fromSuitPile.name === "king") {
      // add king to this column
      let tmpGrid = [...grid];
      tmpGrid[columnIndex].push(fromSuitPile);

      // remove from suit pile. We know this card is a king, so it's just .slice(0,11), card 11 is the queen
      let tmpSuitPiles = {...suitPiles};
      tmpSuitPiles[fromSuitPile.suit] = tmpSuitPiles[fromSuitPile.suit].slice(0,11);

      // set grid
      setGrid(tmpGrid);

      // set suitPiles
      setSuitPiles(tmpSuitPiles);
    } else {
      alert("the card you have selected cannot go there");
    }

    // set suit pile stuff back to false
    setFromSuitPile(null);
    setHighlightSuits({
      'spades' : false,
      'hearts' : false,
      'clubs' : false,
      'diamonds' : false
    });
  }

  
   



















  // use Effects
  // use effect for deck
  useEffect(() => {
    console.log("Deck");
    console.log(deck);
  }, [deck]);

  // use effect for stack
  useEffect(() => {
    console.log("stack");
    console.log(stack);
  }, [stack]);

  // use effect for grid
  useEffect(() => {
    console.log("Grid:");
    console.log(grid);
  }, [grid]);

  // use effect for dealing cards to the grid once deck is shuffled
  useEffect(() => {

    // only run when the deck has been newly shuffled
    if (deck.length === 52) {

      // temporary array which we will use to refresh the grid
      let tmpGrid = [];

      // starting values for start index and num cards
      let startIndex = 0;
      let numCards = 1;

      // add columns of cards to tmpGrid
      for (let i = 0; i < 7; i++) {

        // hand cards to current column
        let column = deck.slice(startIndex, startIndex + numCards);

        // change start index and num cards for next column
        startIndex = startIndex + numCards;
        numCards += 1;

        // flip the last card of the current column
        column[column.length-1].flipped = true;

        // push this current column to the tmpGrid
        tmpGrid.push(column);
      }

      // set grid to be tmpGrid
      setGrid(tmpGrid);

      // get rid of the 28 cards we have dealt from the deck
      setDeck(deck.slice(28, ));
    }

  }, [deck]);
  // use effect for suitHighlights
  useEffect(() => {
    console.log("highlight suits:");
    console.log(highlightSuits);
  }, [highlightSuits]);
  // use effect for when game is complete
  useEffect(() => {
    let totalComplete = 0;
    for (const suitName in suitPiles) {
      if (suitPiles[suitName].length === 13) {
        totalComplete += 1;
      }
    }
    if (totalComplete === 4) {
      setGameWon(true);
    }
  }, [suitPiles]);


























  // welcome page
  if (!startGame) {
    return (
      <div className="App">

        <h1>Welcome to Solitaire</h1>

        <button id="startGameButton" onClick={handleStartClick}> Start </button>

      </div>
    )
  }
  // Main App
  return (
    <div className="App">
      {/* top section where deck and suit piles are */}
      <div className="topSection" id="topSection">
        {/* container for deck and stack */}
        <div className="deckStackContainer">

          {/* button for quitting the game */}
          <button id="quitButton" onClick={handleQuitClick}> Quit </button>

          {/* deck */}
          <div 
          className="playingCard" 
          id="deck" 
          style={deck.length ? {border : "3px solid white", backgroundColor : "navy"} : {border : "3px solid white", opacity : "0.5"}}
          onClick={handleDeckClick}
          > 
            {deck.length ? "Deck" : "empty"} 
          </div>

          {/* stack */}
          <div 
          className="playingCard" 
          id="stack" 
          style={stack.length ? {border : "1px solid black"} : {border : "3px solid white", opacity: "0.5"}}
          onClick={stack.length ? handleStackClick : null}
          >
            {stack.length ? <img src={`${stack[stack.length-1].img}`}></img> : null}
          </div>
        </div>
        
        {/* suit piles */}
        <div className="suitPilesContainer">
          <div 
          className="playingCard"
          id="spadesPile"
          style={suitPiles['spades'].length ? highlightSuits['spades'] ? {backgroundColor : "lightblue"} : {backgroundColor: "white"} : {border : "3px solid white", opacity : "0.5"}}
          onClick={!gameWon ? () => handleSuitPileClick('spades') : null}
          > 
            {suitPiles['spades'].length ? <img src={`${suitPiles['spades'][suitPiles['spades'].length-1].img}`}></img> : null}
          </div>

          <div 
          className="playingCard" 
          id="heartsPile"
          style={suitPiles['hearts'].length ? highlightSuits['hearts'] ? {backgroundColor : "lightblue"} : {backgroundColor: "white"} : {border : "3px solid white", opacity : "0.5"}}
          onClick={!gameWon ? () => handleSuitPileClick('hearts') : null}
          > 
            {suitPiles['hearts'].length ? <img src={`${suitPiles['hearts'][suitPiles['hearts'].length-1].img}`}></img> : null}
          </div>

          <div 
          className="playingCard" 
          id="clubsPile"
          style={suitPiles['clubs'].length ? highlightSuits['clubs'] ? {backgroundColor : "lightblue"} : {backgroundColor: "white"} : {border : "3px solid white", opacity : "0.5"}}
          onClick={!gameWon ? () => handleSuitPileClick('clubs') : null}
          > 
            {suitPiles['clubs'].length ? <img src={`${suitPiles['clubs'][suitPiles['clubs'].length-1].img}`}></img> : null}
          </div>

          <div 
          className="playingCard" 
          id="diamondsPile"
          style={suitPiles['diamonds'].length ? highlightSuits['diamonds'] ? {backgroundColor : "lightblue"} : {backgroundColor: "white"} : {border : "3px solid white", opacity : "0.5"}}
          onClick={!gameWon ? () => handleSuitPileClick('diamonds') : null}
          > 
            {suitPiles['diamonds'].length ? <img src={`${suitPiles['diamonds'][suitPiles['diamonds'].length-1].img}`}></img> : null}
          </div>

        </div>
      </div>

      {gameWon && <button onClick={() => (setStartGame(false))}> Play Again </button>}
      
      {/* grid section where the columns of cards are */}
      <div className="grid" id="grid">
        {/* .map to split each array from grid into "columnContainers" */}
        {/* from each column container .map to display the cards into a column */}
        {
          grid.length && 
          grid.map((column, columnIndex) => (
            <div className="columnContainer" key={columnIndex}>
              {
                column.length ?
                column.map((card, cardIndex) => (
                  <div className="playingCard" key={cardIndex} title={card.flipped ? `${card.name} ${card.suit}` : null}
                  style={card.flipped ? {backgroundColor: "white", transform : `translate(0px, ${cardIndex * -80}px`, border : "1px solid lightgrey"} : {border : "3px solid white", backgroundColor : "navy", transform : `translate(0px, ${cardIndex * -80}px`}}
                  onClick={card.flipped ? () => handleGridCardClick(columnIndex, cardIndex)  : null}>
                    {card.flipped ? <img src={`${card.img}`}></img> : null}
                  </div>
                )) :
                <div 
                className="playingCard" 
                style={{border : "3px solid white", opacity: "0.5"}}
                onClick={fromSuitPile ? () => handleEmptyColumnClick(columnIndex) : null}></div>
              }
            </div>
          ))
        }
      </div>

    </div>
  );
}

export default App;