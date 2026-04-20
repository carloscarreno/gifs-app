import { useRef, useState } from "react";
import type { Gif } from "../interfaces/gif.interface";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";

//const gifsCache: Record<string, Gif[]> = {}; // En este ambito no se reinicia en cada rendizacion

export const useGifs = () => {
    const [gifs, setGifs] = useState<Gif[]>([]); // Mantiene el estado entre renderizaciones
    const [previousTerms, setPreviousTerms] = useState<string[]>([]); // Mantiene el estado entre renderizaciones
    const gifsCache = useRef<Record<string, Gif[]>>({}); //Mantiene el estado del cache

    const handleTermClicked = async (term: string) => {
        if (gifsCache.current[term]) {
            setGifs(gifsCache.current[term]);
            return;
        }
        const gifs = await getGifsByQuery(term);
        setGifs(gifs);
    };

    const handleSearch = async (query: string = '') => {
        query = query.trim().toLocaleLowerCase();
        if (query.length === 0) return; //si esta vacio no hace nada
        if (previousTerms.includes(query)) return; // Ya existe el elemento no hace nada
        setPreviousTerms([query, ...previousTerms].splice(0, 7)); // Agrega el nuevo elemento query al arreglo
        const gifs = await getGifsByQuery(query); //Obtiene los gifs desde la peticion http via axios
        setGifs(gifs); // Asignamos el arreglo de gifs obtenidos desde la peticion http
        gifsCache.current[query] = gifs; // Agrega el resultado de la busqueda al cache
    };

    return {
        gifs,
        previousTerms,
        handleTermClicked,
        handleSearch,
    };

}
