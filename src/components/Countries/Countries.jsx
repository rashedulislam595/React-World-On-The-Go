import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './countries.css'

const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;

    const [visitedCountry,setVisitedCountry] = useState([]);

    const handelVisitedCountry = (country) =>{
        // console.log("Visited Country clicked",country);
        const newVisitedCountry = [...visitedCountry,country];
        setVisitedCountry(newVisitedCountry);
    }

    return (
        <div>
            <h1>In countries: {countries.length}</h1>
            <h3>Visited Country : {visitedCountry.length} </h3>

            <ol>
                {
                    visitedCountry.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>

            <div className='countries'>
                {
                    countries.map(country => <Country key={country.cca3.cca3} country={country}  handelVisitedCountry={handelVisitedCountry} ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;