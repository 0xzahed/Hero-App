import React from 'react';
import { Link } from 'react-router-dom';
import error404Image from "../../assets/AppImage/error-404.png";

const ErrorPage = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 px-4">
            <div className="text-center">
                <img 
                    src={error404Image} 
                    alt="404 Page Not Found" 
                    className="w-96 h-96 mb-8 mx-auto"
                />
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Oops, page not found!</h1>
                <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto">
                    The page you are looking for is not available.
                </p>
                <Link 
                    to="/" 
                    className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors inline-block"
                >
                    Go Back!
                </Link>
            </div>
        </div>
    );
};

export default ErrorPage;