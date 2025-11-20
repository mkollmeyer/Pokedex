// Load the readline library
const readline = require("readline");
// Setup readline to listen on the stdin stream
const rl = readline.createInterface(process.stdin, process.stdout);

const apiUrl = `https://pokeapi.co/api/v2/`;

/*Takes in the response for the query to search for 1, 2 or 3, and reprompts the user if 
any other search term is entered */
async function run() {
    try {
        showMenu();
        rl.question("What do you want to search for? ", (response) => {
        switch (response) {
            case "1":
                    prompt(searchPoke);
                    break;
            case "2":
                    prompt(searchItem);
                    break;
            case "3":
                    prompt(searchMove);
                    break;
            default:
                console.log("Please enter a valid query (1, 2, or 3). ");
                run();
        }
    });
    } catch {
        console.error("Issue with prompting user.");
    }
};

//Shows the options for the user to search
async function showMenu() {
    console.log("1. Search for pokemon.");
    console.log("2. Search for items.");
    console.log("3. Search for moves.");
}

//Asks the user to enter the term they wanted to search for in pokemon, items, or moves
async function prompt(cb) {
    rl.question("What term do you want to search for? ", (term) => {
        cb(term);});
}

/*Fetches the pokemon from the api, and retrieves the search term from the api, throws an
error if the search term is not in the pokemon page of the api*/
async function searchPoke(term){
    try { const response = await fetch(`${apiUrl}pokemon/?limit=1328`);
    const data = await response.json();
    const js = data.results.find(results=> results.name===term);
        if (js != null){ printPoke(js.url);}
        else {console.error('Pokemon is not in pokedex');
            run();}
    } catch {
        console.error("Error fetching the pokemon");
    }
}

//Fetches the search term from the api, and prints out information
async function printPoke(json){
    try {const response = await fetch(json);
    const data = await response.json();
    console.log(`Pokemon name: ${data.name}`);
    console.log(`Pokemon height: ${data.height}`);
    console.log(`Pokemon weight: ${data.weight}`);
    console.log("Types:")
    for (let i = 0; i < data.types.length; i++){
        console.log(`${data.types[i].type.name}`);
    }
    console.log("Abilities:")
    for (let i = 0; i < data.abilities.length; i++){
        console.log(`${data.abilities[i].ability.name}`);
    }
    } catch {
        console.error("Error in retrieving the pokemon.");
    }
    run();
}

/*Fetches the item from the api, and retrieves the search term from the api, throws an
error if the search term is not in the item page*/
async function searchItem(term){
    try { const response = await fetch(`${apiUrl}item/?limit=2180`);
    const data = await response.json();
    const js = data.results.find(results=> results.name===term);
    if (js != null){ printItem(js.url);}
    else {console.error('Item is not in pokedex');
        run();}
    } catch {
        console.error("Error fetching the items");
    }
}

//Fetches the search term from the api, and prints out information
async function printItem(json){
    try { const response = await fetch(json);
    const data = await response.json();
    console.log(`Item name: ${data.name}`);
    console.log(`Category: ${data.category.name}`);
    console.log("Effect:")
    for (let i = 0; i < data.effect_entries.length; i++){
        console.log(`${data.effect_entries[i].effect}`);
    }
    console.log("Attributes:")
    for (let i = 0; i < data.attributes.length; i++){
        console.log(`${data.attributes[i].name}`);
    }
    } catch {
        console.error("Error in retrieving the item.");
    }
    run();
}

/*Fetches the move from the api, and retrieves the search term from the api, throws an
error if the search term is not in the move page*/
async function searchMove(term){
    try { const response = await fetch(`${apiUrl}move/?limit=937`);
    const data = await response.json();
    const js = data.results.find(results=> results.name===term);
    if (js != null){ printMove(js.url);}
    else {console.error('Move is not in pokedex');
        run();}
    } catch {
        console.error("Error fetching the pokemon");
    }
}

//Fetches the search term from the api, and prints out information
async function printMove(json){
    try { const response = await fetch(json);
    const data = await response.json();
    console.log(`Name: ${data.name}`);
    console.log(`Accuracy: ${data.accuracy}`);
    console.log("Effect:")
    for (let i = 0; i < data.effect_entries.length; i++){
        console.log(`${data.effect_entries[i].effect}`);
    }
    } catch {
        console.error("Error in retrieving the move.");
    }
    run();
}

run();