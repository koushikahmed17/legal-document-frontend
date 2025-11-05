
const API_BASE_URL = 'http://localhost:8000';

export const searchDocuments = async ( query ) => {
    const response = await fetch( `${ API_BASE_URL }/generate`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify( { query: query.trim() } ),
    } );

    if ( !response.ok ) {
        throw new Error( `HTTP error! status: ${ response.status }` );
    }

    return await response.json();
};

