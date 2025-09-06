import React, { useState, useEffect } from 'react';
import PokemonCard from './components/PokemonCard';

import './App.css';

function App() {
  // Состояние для хранения списка покемонов
  const [pokemons, setPokemons] = useState([]);
  // Состояние для отслеживания загрузки
  const [loading, setLoading] = useState(true);
  // Состояние для текста поиска
  const [searchTerm, setSearchTerm] = useState('');
  // состояние для пагинации ('Загрузить ещё')
  const [offset, setOffset] = useState(0);
  // Состояние для отслеживания первоначальной загрузки
  const [initialLoad, setInitialLoad] = useState(true)



  useEffect(() => {
    if (!initialLoad && offset === 0) return

    const fetchPokemons = async () => {
      try {

        const fetchData = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=12&offset=${offset}`);
        const data = await fetchData.json();

        const detailedPromises = data.results.map(pokemon =>
          fetch(pokemon.url).then(res => res.json())
        );

        const detailedPokemons = await Promise.all(detailedPromises);

        setPokemons(prevPokemons => [...prevPokemons, ...detailedPokemons]);

      } catch (error) {
        console.error("Не удалось загрузить покемонов: ", error);
      } finally {
        setLoading(false);
        setInitialLoad(false);
      }
    };
    fetchPokemons();
  }, [offset, initialLoad]);

  // Если данные еще грузятся, показываем сообщение
  if (loading) {
    return <div className='pokemon-loader loader'></div>;
  }

  const filteredPokemons = pokemons.filter(pokemon => pokemon.name.includes(searchTerm.toLowerCase()));

  const handleInput = (e => setSearchTerm(e.target.value))

  const handleLoadMore = () => {
    setOffset(prevOffset => prevOffset + 12);
  }

  return (
    <div className="pokemon-app">
      <input value={searchTerm} onChange={handleInput}></input>
      <div className="pokemon-grid">
        {filteredPokemons.map(pokemon => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
      <button onClick={handleLoadMore}>Загрузить ещё</button>
    </div >
  );
}

export default App;
