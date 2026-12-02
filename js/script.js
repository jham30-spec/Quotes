/****************************
        Quote Array
/****************************/

let quotes = [
    {
        quote:'It always seems impossible until it is done.', source: 'Nelson Mandela', citation: 'Umkhonto we Sizwe', year:1999 
    },
    
    {
        quote:'Keep your face always toward the sunshine—and shadows will fall behind you.', source: 'Walt Whitman', citation: 'Leaves of Grass', year:1897
    },
    
    {
        quote:'Happiness can be found in even the darkest of times, if one only remembers to turn on the light', source: 'Albus Dumbledore', citation: 'Harry Potter and the Prisoner of Azkaban', year:1993
    },
    
    {
        quote:'Whether you think you can, or you think you cant—you are right.', source: 'Henry Ford', citation: 'Ford Motor Company', year:1928
    },
    
    {
        quote:'Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that.', source: 'Dr. Martin Luther King Jr.', citation: 'Strength to Love', year:1962
    },
    
    {
        quote:'I disapprove of what you say, but I will defend to the death your right to say it.', source: 'Voltaire', citation: 'Friends of Voltaire', year:1888
    },
    
    {
        quote:'You miss 100% of the shots you do not take.', source: 'Wayne Gretzky', citation:'Hockey News', year:1982
    }
];

/****************************
        getRandomQuote Function
/****************************/

    function getRandomQuote () {
        let randomNum = Math.floor (Math.random()*quotes.length);
        let randomQuote = quotes[randomNum];
        return randomQuote;
    }


    /****************************
        printQuote Function
/****************************/

    function printQuote () {
        let randomQuote = getRandomQuote();
        let quoteBox = document.getElementById("quote-box")
        let html = `<p class="quote"> ${randomQuote.quote}</p>
                    <p class="source"> ${randomQuote.source}
                    <span class="citation"> ${randomQuote.citation}</span>
                    `;
        if(randomQuote.year != 'unknown'){
            html += `<span class="year"> ${randomQuote.year}</span>`;
        }
        html += `</p>`;
        quoteBox.innerHTML = html;
        return document.body.style.backgroundColor=getColor();
    }
//Create random Color backgrounds on each time it is clicked
    function getColor() {
        let r= Math.floor(Math.random()*256) 
        let g= Math.floor(Math.random()*256) 
        let b= Math.floor(Math.random()*256) 

        let rgbColor= `rgb(${r}, ${g}, ${b})`
        return (rgbColor);
    }


    // Create automatic timer for every 5 seconds

    let timer = setInterval(printQuote, 5000);


document.getElementById('load-quote').addEventListener("click", printQuote, false);