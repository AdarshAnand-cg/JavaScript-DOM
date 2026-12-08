
// Assignment 1 - Change Text on Click

let para1 = document.getElementById("para1");
let btn1 = document.getElementById("btn1");

btn1.addEventListener("click", function() {
    para1.innerHTML = "Text has been changed!";
});


// Assignment 2 - Change Style on Click

let heading2 = document.getElementById("heading2");
let btn2 = document.getElementById("btn2");

btn2.addEventListener("click", function() {
    heading2.style.color = "red";
    heading2.style.fontSize = "35px";
    heading2.style.backgroundColor = "yellow";
});


// Assignment 3 - Toggle Text and Color

let box3 = document.getElementById("box3");
let btn3 = document.getElementById("btn3");

let toggle3 = 0;

btn3.addEventListener("click", function() {

    if (toggle3 == 0) {
        box3.innerHTML = "Text has changed!";
        box3.style.backgroundColor = "lightgreen";
        toggle3 = 1;
    }
    else {
        box3.innerHTML = "Original Text";
        box3.style.backgroundColor = "lightblue";
        toggle3 = 0;
    }

});


// Assignment 4 - Live Character Counter

let input4 = document.getElementById("input4");
let count4 = document.getElementById("count4");

input4.addEventListener("input", function() {

    let length4 = input4.value.length;

    count4.innerHTML = length4;

    if (length4 > 40) {
        count4.style.color = "red";
    }
    else {
        count4.style.color = "black";
    }

});


// Assignment 5 - Form Submission Message

let form5 = document.getElementById("form5");
let name5 = document.getElementById("name5");
let message5 = document.getElementById("message5");

form5.addEventListener("submit", function(event) {

    event.preventDefault();

    message5.innerHTML = "Thank you, " + name5.value + "!";

    name5.value = "";

});


// Assignment 6 - Keyboard Color Changer

let box6 = document.getElementById("box6");

document.addEventListener("keydown", function(event) {

    if (event.code == "Space") {

        let random6 = Math.floor(Math.random() * 16777215);

        box6.style.backgroundColor = "#" + random6.toString(16).padStart(6, "0");

    }

});


// Assignment 7 - Counter App

let number7 = document.getElementById("number7");

let count7 = 0;

document.getElementById("increase7").addEventListener("click", function() {

    count7++;
    number7.innerHTML = count7;

    if (count7 > 0) {
        number7.style.color = "green";
    }
    else if (count7 < 0) {
        number7.style.color = "red";
    }
    else {
        number7.style.color = "black";
    }

});

document.getElementById("decrease7").addEventListener("click", function() {

    count7--;
    number7.innerHTML = count7;

    if (count7 > 0) {
        number7.style.color = "green";
    }
    else if (count7 < 0) {
        number7.style.color = "red";
    }
    else {
        number7.style.color = "black";
    }

});

document.getElementById("reset7").addEventListener("click", function() {

    count7 = 0;
    number7.innerHTML = count7;
    number7.style.color = "black";

});


// Assignment 8 - Light / Dark Mode

let btn8 = document.getElementById("btn8");

btn8.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        btn8.innerHTML = "Light Mode";
    }
    else {
        btn8.innerHTML = "Dark Mode";
    }

});


// Assignment 9 - Random Quote Generator

let quotes9 = [
    {
        quote: "Believe in yourself.",
        author: "Unknown"
    },
    {
        quote: "Practice makes a man perfect.",
        author: "Unknown"
    },
    {
        quote: "Never give up.",
        author: "Winston Churchill"
    },
    {
        quote: "Knowledge is power.",
        author: "Francis Bacon"
    },
    {
        quote: "Knowledge is power.",
        author: "Francis Bacon"
    },
    {
        quote: "The only true wisdom is in knowing you know nothing.",
        author: "Socrates"
    },
    {
        quote: "In the middle of difficulty lies opportunity.",
        author: "Albert Einstein"
    },
    {
        quote: "Simplicity is the ultimate sophistication.",
        author: "Leonardo da Vinci"
    },
    {
        quote: "Well begun is half done.",
        author: "Aristotle"
    },
    {
        quote: "Time is what we want most, but what we use worst.",
        author: "William Penn"
    },
    {
        quote: "Do what you can, with what you have, where you are.",
        author: "Theodore Roosevelt"
    },
    {
        quote: "The unexamined life is not worth living.",
        author: "Socrates"
    },
    {
        quote: "What you do speaks so loudly that I cannot hear what you say.",
        author: "Ralph Waldo Emerson"
    },
    {
        quote: "Happiness depends upon ourselves.",
        author: "Aristotle"
    },
    {
        quote: "Turn your wounds into wisdom.",
        author: "Oprah Winfrey"
    },
    {
        quote: "Everything you can imagine is real.",
        author: "Pablo Picasso"
    },
    {
        quote: "Simplicity is about subtracting the obvious and adding the meaningful.",
        author: "John Maeda"
    },
    {
        quote: "Knowing yourself is the beginning of all wisdom.",
        author: "Aristotle"
    },
    {
        quote: "Action is the foundational key to all success.",
        author: "Pablo Picasso"
    },
    {
        quote: "It always seems impossible until it is done.",
        author: "Nelson Mandela"
    },
    {
        quote: "Quality is not an act, it is a habit.",
        author: "Aristotle"
    },
    {
        quote: "Stay hungry, stay foolish.",
        author: "Stewart Brand"
    },
    {
        quote: "The best way to predict the future is to create it.",
        author: "Peter Drucker"
    },
    {
        quote: "An investment in knowledge pays the best interest.",
        author: "Benjamin Franklin"
    },
    {
        quote: "Doubt is the origin of wisdom.",
        author: "Rene Descartes"
    },
    {
        quote: "We are what we repeatedly do.",
        author: "Will Durant"
    },
    {
        quote: "Beware of little expenses; a small leak will sink a great ship.",
        author: "Benjamin Franklin"
    },
    {
        quote: "The journey of a thousand miles begins with a single step.",
        author: "Lao Tzu"
    },
    {
        quote: "Life is what happens when you're busy making other plans.",
        author: "John Lennon"
    },
    {
        quote: "Get busy living or get busy dying.",
        author: "Stephen King"
    },
    {
        quote: "You miss 100% of the shots you don't take.",
        author: "Wayne Gretzky"
    },
    {
        quote: "I think, therefore I am.",
        author: "Rene Descartes"
    },
    {
        quote: "Fortune favors the bold.",
        author: "Virgil"
    },
    {
        quote: "No man is an island.",
        author: "John Donne"
    },
    {
        quote: "To be, or not to be, that is the question.",
        author: "William Shakespeare"
    },
    {
        quote: "That which does not kill us makes us stronger.",
        author: "Friedrich Nietzsche"
    },
    {
        quote: "The only thing we have to fear is fear itself.",
        author: "Franklin D. Roosevelt"
    },
    {
        quote: "Be the change that you wish to see in the world.",
        author: "Mahatma Gandhi"
    },
    {
        quote: "In three words I can sum up everything I've learned about life: it goes on.",
        author: "Robert Frost"
    },
    {
        quote: "If you tell the truth, you don't have to remember anything.",
        author: "Mark Twain"
    },
    {
        quote: "A friend to all is a friend to none.",
        author: "Aristotle"
    },
    {
        quote: "To err is human; to forgive, divine.",
        author: "Alexander Pope"
    },
    {
        quote: "All that glitters is not gold.",
        author: "William Shakespeare"
    },
    {
        quote: "He who has a why to live can bear almost any how.",
        author: "Friedrich Nietzsche"
    },
    {
        quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        quote: "Imagination is more important than knowledge.",
        author: "Albert Einstein"
    },
    {
        quote: "Not all those who wander are lost.",
        author: "J.R.R. Tolkien"
    },
    {
        quote: "Keep your face always toward the sunshine—and shadows will fall behind you.",
        author: "Walt Whitman"
    },
    {
        quote: "The purpose of our lives is to be happy.",
        author: "Dalai Lama"
    },
    {
        quote: "You only live once, but if you do it right, once is enough.",
        author: "Mae West"
    },
    {
        quote: "The mind is everything. What you think you become.",
        author: "Buddha"
    },
    {
        quote: "Try not to become a man of success. Rather become a man of value.",
        author: "Albert Einstein"
    },
    {
        quote: "A room without books is like a body without a soul.",
        author: "Marcus Tullius Cicero"
    },
    {
        quote: "Yesterday is history, tomorrow is a mystery, today is a gift.",
        author: "Eleanor Roosevelt"
    }
];

let quote9 = document.getElementById("quote9");
let author9 = document.getElementById("author9");
let btn9 = document.getElementById("btn9");

btn9.addEventListener("click", function() {

    let random9 = Math.floor(Math.random() * quotes9.length);

    quote9.innerHTML = quotes9[random9].quote;
    author9.innerHTML = "👈 " + quotes9[random9].author + " 👉";

});


// Assignment 10 - Mini Todo List

let task10 = document.getElementById("task10");
let add10 = document.getElementById("add10");
let list10 = document.getElementById("list10");

add10.addEventListener("click", function() {

    if (task10.value != "") {

        let li10 = document.createElement("li");
        li10.innerHTML = task10.value;
        let delete10 = document.createElement("button");
        delete10.innerHTML = "Delete";
        delete10.addEventListener("click", function() {
            li10.remove();
        });

        li10.appendChild(delete10);
        list10.appendChild(li10);
        task10.value = "";

    }

});
