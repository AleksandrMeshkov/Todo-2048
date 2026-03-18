import { useState, useEffect, useCallback } from 'react'
import '../styles/Game2048.css'

const GRID_SIZE = 4;

export function Game2048() {
  const createEmptyGrid = () => 
    Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0));

  const [grid, setGrid] = useState<number[][]>(createEmptyGrid());
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  const addRandomTile = useCallback((currentGrid: number[][]) => {
    const emptyCells = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (currentGrid[r][c] === 0) emptyCells.push({ r, c });
      }
    }

    if (emptyCells.length > 0) {
      const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
      currentGrid[r][c] = Math.random() > 0.1 ? 2 : 4;
    }
    return [...currentGrid];
  }, []);

  const startNewGame = useCallback(() => {
    let initialGrid = createEmptyGrid();
    initialGrid = addRandomTile(initialGrid);
    initialGrid = addRandomTile(initialGrid);
    setGrid(initialGrid);
    setScore(0);
  }, [addRandomTile]);

  useEffect(() => {
    startNewGame();
  }, [startNewGame]);


  const slideAndMerge = (row: number[]) => {
    let filteredRow = row.filter(val => val !== 0);
    let newRow = [];
    
    for (let i = 0; i < filteredRow.length; i++) {
      if (filteredRow[i] === filteredRow[i + 1]) {
        const combinedValue = filteredRow[i] * 2;
        newRow.push(combinedValue);
        setScore(prev => {
          const newScore = prev + combinedValue;
          if (newScore > bestScore) setBestScore(newScore);
          return newScore;
        });
        i++; 
      } else {
        newRow.push(filteredRow[i]);
      }
    }
    
    while (newRow.length < GRID_SIZE) newRow.push(0);
    return newRow;
  };

  const rotateRight = (matrix: number[][]) => {
    return matrix[0].map((_, index) => matrix.map(row => row[index]).reverse());
  };

  const rotateLeft = (matrix: number[][]) => {
    return matrix[0].map((_, index) => matrix.map(row => row[row.length - 1 - index]));
  };

  const move = (direction: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => {
    let tempGrid = [...grid.map(row => [...row])];
    let rotatedCount = 0;

    if (direction === 'UP') {
      tempGrid = rotateLeft(tempGrid);
      rotatedCount = 1;
    } else if (direction === 'RIGHT') {
      tempGrid = tempGrid.map(row => [...row].reverse());
    } else if (direction === 'DOWN') {
      tempGrid = rotateRight(tempGrid);
      rotatedCount = 3;
    }

    const movedGrid = tempGrid.map(row => slideAndMerge(row));

    let finalGrid = movedGrid;
    if (direction === 'UP') {
      finalGrid = rotateRight(finalGrid);
    } else if (direction === 'RIGHT') {
      finalGrid = finalGrid.map(row => [...row].reverse());
    } else if (direction === 'DOWN') {
      finalGrid = rotateLeft(finalGrid);
    }

    if (JSON.stringify(grid) !== JSON.stringify(finalGrid)) {
      setGrid(addRandomTile(finalGrid));
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') move('LEFT');
      if (e.key === 'ArrowRight') move('RIGHT');
      if (e.key === 'ArrowUp') move('UP');
      if (e.key === 'ArrowDown') move('DOWN');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [grid]);

  return (
    <div className="game-container">
      <div className="header">
        <div className="title-section">
          <h1>2048</h1>
          <button className="restart-btn" onClick={startNewGame}>Новая игра</button>
        </div>
        <div className="score-container">
          <div className="score-box">Счет: <span>{score}</span></div>
          <div className="score-box">Лучший: <span>{bestScore}</span></div>
        </div>
      </div>
      
      <div className="grid">
        {grid.map((row, rIdx) => (
          row.map((cell, cIdx) => (
            <div key={`${rIdx}-${cIdx}`} className={`cell tile-${cell}`}>
              {cell !== 0 ? cell : ''}
            </div>
          ))
        ))}
      </div>
      <p className="hint">Используй <b>стрелки</b> для перемещения плиток</p>
    </div>
  );
}