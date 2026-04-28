import { use, useState } from "react";
import Country from "./Country";

const Countrieses = ({ Countries }) => {

const datas = use(Countries);
const data =datas.countries

const [countVisited , setCountVisiteds] = useState(0);
const handleVisiteds = (visited) => {
    if(visited){
        setCountVisiteds(countVisited + 1);
    }
};

    return (
        <div>
         <div className="text-center my-6">
    <h1 className="text-2xl font-semibold">
        Countries ({data.length})
    </h1>

    <p className="text-gray-600 mt-1">
        Total Visited: {countVisited}
    </p>
</div>
           <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4'>
             {data.map((country) => (
                <Country handleVisiteds={handleVisiteds} key={country.code} country={country} />
            ))}
           </div>
        </div>
    );
};

export default Countrieses;