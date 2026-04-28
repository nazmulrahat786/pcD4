import React, { useState } from 'react';

const Country = ({country , handleVisiteds}) => {
const [visited, setVisited] = useState(false);

const handleVisited = () => {
    setVisited(!visited);
    handleVisiteds(!visited);
}

    return (
        <div className={`border rounded-xl p-4 w-60 text-center shadow-sm transition ${visited ? 'bg-green-100' : 'bg-white'}`} >
            
            <img 
                className='w-28 h-20 object-cover mx-auto mb-3 rounded' 
                src={country.flags.flags.png} 
                alt={country.name.common} 
            />
            
            <h1 className='text-lg font-semibold'>
                {country.name.common}
            </h1>

            <p className='text-sm text-gray-500 mt-1'>
              Capital: {country.capital.capital}
            </p>

            <p className='text-sm text-gray-500 mb-3'>
                Population: {country.population.population}
            </p>

            <button  
                onClick={handleVisited} 
                className={`w-full py-2 rounded-md text-sm font-medium transition 
                ${visited 
                    ? 'bg-green-500 text-white hover:bg-green-600' 
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
            >
                {visited ? 'Visited ✓' : 'Mark as Visited'}
            </button>
        </div>
    );
};

export default Country;