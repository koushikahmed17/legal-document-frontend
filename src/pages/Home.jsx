import React, { useState } from 'react'
import SearchBar from '../components/SearchBar'

import { searchDocuments } from '../api/apiClient'
import ResultsList from '../components/ResultList'

const Home = () => {
    const [ query, setQuery ] = useState( '' )
    const [ results, setResults ] = useState( [] )
    const [ loading, setLoading ] = useState( false )
    const [ error, setError ] = useState( null )
    const [ hasSearched, setHasSearched ] = useState( false )

    const handleSearch = async () => {
        setError( null )
        setResults( [] )
        setHasSearched( true )

        if ( !query.trim() ) {
            setError( 'Please enter a search query' )
            return
        }

        setLoading( true )

        try {
            const data = await searchDocuments( query )
            setResults( data?.results || [] )
        } catch ( err ) {
            console.error( 'Search error:', err )
            setError(
                'Failed to search documents. Please ensure the backend server is running on port 8000.'
            )
        } finally {
            setLoading( false )
        }
    }
    return (
        <div className="min-h-screen bg-gray-100 w-full">
            <div className="max-w-4xl mx-auto w-full p-10 py-8">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-gray-800 mb-3">⚖️ Legal Document Search</h1>
                    <p className="text-lg text-gray-600">Find relevant legal documents and summaries</p>
                </div>
                <div className="mb-6">
                    <SearchBar
                        query={ query }
                        setQuery={ setQuery }
                        onSearch={ handleSearch }
                        loading={ loading }
                    />
                </div>
                { error && (
                    <div className="mb-6 bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg">
                        <strong className="font-semibold">❌ Error:</strong> { error }
                    </div>
                ) }
                <ResultsList
                    results={ results }
                    hasSearched={ hasSearched }
                    loading={ loading }
                />
            </div>
        </div>
    )
}

export default Home