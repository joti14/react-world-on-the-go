import React, { useState } from 'react';
import './Country.css'

const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    const [visited, setVisited] = useState(false);

    // console.log(country)
    // console.log(handleVisitedCountries)

    const handleVisited = () => {
        // if(visited){
        //     setVisited(false)
        // }else{
        //     setVisited(true)
        // }

        // setVisited(visited ? false : true)

        setVisited(!visited);

        handleVisitedCountries(country);
    }

    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country?.flags?.flags?.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Capital: {country.capital.capital}</p>
            <p>Population: {country.population.population}</p>
            <p>Currency: {Object.values(country?.currencies?.currencies || {})[0]?.name}</p>
            <p>Continents: {country.continents.continents}</p>
            <p>Area: {country.area.area} {country.area.area > 30000 ? 'Big Country': 'Small Country'}</p>
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
            <button onClick={() => {handleVisitedFlags(country?.flags?.flags?.png)}}>Add Visited Flag</button>
        </div>
    );
};

export default Country;