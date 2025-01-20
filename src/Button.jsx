/* eslint-disable react/prop-types */
import { ArrowRight16Regular } from '@fluentui/react-icons';
import React from 'react';

const Button = ({ children, className, url }) => {
    const handleClick = () => {
        // Track the button click event
        if (window.gtag) {
            // Track the page view
            window.gtag('event', 'page_view', {
                page_title: 'Get Started Conversion',
                page_location: 'archon.inc/get-started',
                page_path: '/get-started'
            });

            // Track the conversion event
            window.gtag('event', 'conversion', {
                'event_category': 'engagement',
                'event_label': 'Get Started Click',
                'value': 1,
            });

            // Small delay to ensure tracking is sent before redirect
            setTimeout(() => {
                if (url) {
                    window.open(url, '_blank');
                }
            }, 100);
        } else {
            // If gtag isn't available, just open the URL
            if (url) {
                window.open(url, '_blank');
            }
        }
    }

    return (
        <button onClick={handleClick} className={`${className} border-gray-300 border-opacity-40 md:backdrop-blur-none backdrop-blur-lg border-[1px] rounded-lg md:px-5 md:py-2 px-8 py-3 text-left flex items-center group hover:border-gray-400 transition-all shadow-sm`}>
            {children}
            <ArrowRight16Regular className='ml-8 mr-2 group-hover:translate-x-2 transition-all duration-300' style={{ verticalAlign: 'middle' }} />
        </button>
    );
};

export default Button;