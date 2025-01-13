/* eslint-disable react/prop-types */
import React from 'react';

const ProductChip = ({ icon: Icon, title }) => {
    return (
        <div className="bg-gray-100 p-3 m-[2px] flex justify-center flex-col">
            {Icon && <Icon className="h-[32px] w-[32px]" />}
            <p>{title}</p>
        </div>
    );
};

export default ProductChip;