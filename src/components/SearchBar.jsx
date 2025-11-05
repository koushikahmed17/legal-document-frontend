import React from 'react'
import { FiSearch } from "react-icons/fi";

const SearchBar = ( { query, setQuery, loading, onSearch } ) => {
    const handleKeyPress = ( e ) => {
        if ( e.key === 'Enter' ) {
            onSearch()
        }
    }
    return (
        <div className='flex justify-center mb-6'>
            <div className='w-full max-w-xl bg-white rounded-lg shadow-md flex items-center p-3'>
                <input type="text"
                    className='flex-1 px-4 py-2 text-gray-700 bg-white rounded-l-lg focus:outline-none placeholder:text-gray-400'
                    placeholder='Serch Document here...'
                    value={ query }
                    onChange={ ( e ) => setQuery( e.target.value ) }
                    onKeyPress={ handleKeyPress }
                    disabled={ loading } />

                <button className='flex flex-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-3 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
                    onClick={ onSearch }
                    disabled={ loading }
                >
                    <FiSearch className="w-5 h-5" />
                    <span>{ loading ? 'Searching...' : 'Search' }</span>
                </button>
            </div>
        </div>
    )
}

export default SearchBar
