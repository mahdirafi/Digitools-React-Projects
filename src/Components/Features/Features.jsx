import React, { use} from 'react';
import FeaturesCard from './FeaturesCard';
 

const Features = ({featurePromise,carts,setCarts}) => {
    const Feature = use(featurePromise)
    // console.log(Feature);


    return (
        <>
        <div>
            
             

        </div>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 w-11/12 mx-auto'>

           { Feature.map(feature => 

            <FeaturesCard key={feature.id} feature={feature} carts={carts} setCarts={setCarts}/>
        )}
            </div>
        </>
    );
};

export default Features;