
function PokemonCard({ pokemon }) {
    return (
        <div className="pokemon-card">
            <div className="pokemon-image-container">
                <img src={pokemon.sprites.other['official-artwork'].front_default} alt={pokemon.name} className="pokemon-image" />
            </div>
            <div className="pokemon-descr">
                <h3 className="pokemon-name">{pokemon.name}</h3>
                <p className="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</p>
                <div className="pokemon-types">
                    {pokemon.types.map(elem => (
                        <span key={elem.type.name} className={`type-badge type-${elem.type.name}`}>{elem.type.name}</span>
                    ))}
                </div>
                <div className="pokemon-stats">
                    <h3>Base stats:</h3>
                    {pokemon.stats.map(statElem => (
                        <p key={statElem.stat.name}>{statElem.stat.name.replace('-', ' ')}: <strong>{statElem.base_stat}</strong></p>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PokemonCard;


/* 
    заметка: в строках: 13-15, 19-21 используется map, когда 
мы используем map он всегда возвращает новый массив, соответственно
должен быть return, так бы и было поставив мы фигурные скобки {},
тогда мы бы могли вернуть span или p как объект и ключевое слово
return Нам было бы необходимо. Но я просто обернул span и p в обычные
круглые скобки (), тем самым заменив return на эти скобки, эт ои есть
return. Поэтмоу правильно как с ключевым словом return + {},
Так ипросто скобочки. 
*/