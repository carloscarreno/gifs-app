import { useEffect, useState, type KeyboardEvent } from "react";

interface Props {
    placeholder?: string;
    onQuery: (query: string) => void;
}

export const SearchBar = ({ placeholder = 'Busca el gif que te gusta', onQuery }: Props) => {

    const [query, setQuery] = useState('');


    // Patron: debounce
    //Si el usuario sigue escribiendo rápido, los timeouts anteriores se cancelan.
    //Solo se ejecuta el último, cuando el usuario deja de escribir por 700 ms.
    // El efecto se activa immediatamente el componente es renderizado en pantalla.
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            onQuery(query);
        }, 1000);
        return (() => { // Retorna una funcion de limpieza . se ejecuta cuando se desmonta el componente
            clearTimeout(timeoutId);
        });
    }, [query, onQuery]);

    const handleSearch = () => {
        onQuery(query);
        setQuery('');
    };

    // Detecta que presionaste enter
    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="search-container">
            <input
                type="text"
                placeholder={placeholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button onClick={handleSearch}>Buscar</button>
        </div>
    )
}
