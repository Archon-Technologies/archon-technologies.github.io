/* eslint-disable react/prop-types */
import { ArrowRight16Regular } from '@fluentui/react-icons';
import React from 'react';

const Button = ({ children, className, url }) => {
    const goto = () => {
        if (!url) return;
        window.open(url, '_blank');
    }

    return (
        <button onClick={goto} className={`${className} border-gray-300 border-opacity-40 md:backdrop-blur-none backdrop-blur-lg border-[1px] rounded-lg md:px-5 md:py-2 px-8 py-3 text-left flex items-center group hover:border-gray-400 transition-all shadow-sm`}>
            {children}
            <ArrowRight16Regular className='ml-8 mr-2 group-hover:translate-x-2 transition-all duration-300' style={{ verticalAlign: 'middle' }} />
        </button>
    );
};

export default Button;