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



  useEffect(() => {
    let ignore = false;
    const fetchPokemons = async () => {
      try {
        const fetchData = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=12&offset=${offset}`);
        const data = await fetchData.json();

        const detailedPromises = data.results.map(pokemon =>
          fetch(pokemon.url).then(res => res.json())
        );

        const detailedPokemons = await Promise.all(detailedPromises);

        if (!ignore) {
          setPokemons(prevPok => [...prevPok, ...detailedPokemons]);
        }

      } catch (error) {
        console.error("Не удалось загрузить покемонов: ", error);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };
    fetchPokemons();
    return () => {
      ignore = true;
    };
  }, [offset]);

  // Если данные еще грузятся, показываем сообщение
  if (loading) {
    return <div className='pokemon-loader loader'></div>;
  }

  const filteredPokemons = pokemons.filter(pokemon => pokemon.name.includes(searchTerm.toLowerCase()));

  const handleInput = (e => setSearchTerm(e.target.value))

  const handleLoadMore = () => {
    setOffset(prevOffset => prevOffset + 12);
  }

  if (filteredPokemons) {

  }

  return (
    <div className="pokemon-app">
      <div class="pokemon-input-wrapper">
        <input name='pokemon-input' className='pokemon-input' value={searchTerm} onChange={handleInput} placeholder='Найти покемона' />
      </div>
      <div className="pokemon-grid">
        {filteredPokemons.map(pokemon => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
      {searchTerm === '' && (
        <button onClick={handleLoadMore} className='pokemon-button'>Загрузить ещё</button>
      )
      }
    </div >
  );
}

export default App;
