
import { useState } from 'react';
import './country.css'

const Country = ({ country , handelVisitedCountry}) => {
    const imgStyle = {
        width: "100px"
    }

    const [visited, setVisited] = useState(false)

    // console.log(handelVisitedCountry)


    const handelVisited = () => {
        // 1 system or basic system
        // if(visited){
        //     setVisited(false);
        // }else{
        //     setVisited(true)
        // }

        // 2nd system
        // setVisited(visited ? false : true)

        //3rd system
        setVisited(!visited);
        handelVisitedCountry(country)
    }

    return (
        <div className={`country ${visited && "country-visited"}`}>
            <img style={imgStyle} src={country.flags.flags.png} alt={country.flags.flags.alt}></img>
            <h2>Name : {country.name.common}</h2>
            <p>Region : {country.region.region}</p>
            <p>Population : {country.population.population}</p>
            <p>{country.area.area} {country.area.area > 300000 ? "Bigg country" : "Small Country"}</p>
            <button onClick={handelVisited}>{visited ? "Visited" : "Not Visited"}</button>
        </div>
    );
};

export default Country;