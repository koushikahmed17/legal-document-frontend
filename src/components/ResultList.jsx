import React from 'react'

function ResultsList ( { results, hasSearched, loading } ) {
    // Initial state - No Search Yet
    if ( !hasSearched && !loading ) {
        return (
            <div className="mt-8">
                <div className="text-center text-gray-500 py-10 px-4">
                    Enter a search query above to find legal documents
                </div>
            </div>
        )
    }

    // Loading state
    if ( loading ) {
        return (
            <div className="mt-8 text-center py-10">
                <div className="text-lg text-purple-600 font-medium">
                    🔍 Searching legal documents...
                </div>
            </div>
        )
    }

    // Results display
    if ( results.length > 0 ) {
        return (
            <div className="mt-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                    Found { results.length } document{ results.length !== 1 ? 's' : '' }
                </h2>
                <div className="flex flex-col gap-4">
                    { results.map( ( result, index ) => (
                        <div
                            key={ index }
                            className="bg-gray-50 border-l-4 border-purple-500 p-5 rounded-lg hover:shadow-md hover:translate-x-1 transition-all duration-200"
                        >
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                📄 { result.title }
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                { result.summary }
                            </p>
                        </div>
                    ) ) }
                </div>
            </div>
        )
    }

    // No results
    return (
        <div className="mt-8">
            <div className="text-center text-gray-500 py-10 px-4">
                No documents found. Please try a different search term.
            </div>
        </div>
    )
}

export default ResultsList