// (Array) -> Object
// Takes an array and returns and object where each key is the index of the
// array and each value is the value.
// Example: [1, 2, 3] -> { "0": 1, "1": 2, "2": 3 }
function arrayToObject(arr) {
    const obj = {};
    for (let i = 0; i < arr.length; i++) {
        obj[i] = arr[i];
    }
    return obj;
}


// (String) -> Object
// Return a dictionary of  inventory items encoded in the provided string.
// An Item is an object with 3 keys:
//     - 'name'
//     - 'paid' - price we paid
//     - 'charging' - price we're charging
// The provided string seperates each item with a newline and each piece of an
// item with a tab.
function readInventory(inventoryStr) {
    const inventory = {};
    const items = inventoryStr.split('\n');
    if (items.length === 1 && items[0] === '') {
        return inventory;}
    for (let i = 0; i < items.length; i++) {
        const [name, paid, charging] = items[i].split('\t');
        inventory[name] = {
            name: name,
            paid: parseFloat(paid),
            charging: parseFloat(charging)
        };}
    return inventory;
}

// (Object) -> Bool
// Takes input in the same format as the output of "readInventory" and returns
// true if there are no items that cost more than $1.
// isDollarStore
// a store with all items <= $1 is a dollar store
// a store with any items above $1 is not a dollar store
// a store without any items is a dollar store
// a store with items above $1 is not a dollar store
function isDollarStore(inventory) {
    for (let item in inventory) {
        if (inventory[item].price > 1) {
            return false;
        }
    }
    return true;
}
// Movie
// doesn't equal another movie with the different attributes
// has a title, director, genre, and cast list
// equals another movie with the same attributes
// can be turned into a human-readable string
function Movie(title, director, genre, cast) {
    return {
        title,
        director,
        genre,
        cast,
        toString() {
            return (
                `Title: ${title}\n` +
                `Director: ${director}\n` +
                `Genre: ${genre}\n` +
                'Cast:\n' +
                cast.map(actor => `- ${actor}`).join('\n')
            );
        },
        equals(other) {
            return (
                title === other.title &&
                director === other.director &&
                genre === other.genre &&
                cast.join() === other.cast.join()
            );
        }
    };
}
// FMDB
// searching by director
// searcing by cast member
// has a list of movies
function FMDB(movies) {
    const fmdb = {
        movies,
        moviesByDirector(director) {
            return movies.filter(movie => movie.director === director);
        },
        moviesByCastMember(actor) {
            return movies.filter(movie => movie.cast.includes(actor));
        },
        moviesByGenre(genre) {
            return movies.filter(movie => movie.genre === genre);
        }

    };

    return fmdb;
}