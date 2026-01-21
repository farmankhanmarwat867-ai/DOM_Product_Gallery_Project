// container
let container = document.createElement("div");
container.className = "container";
document.body.appendChild(container);

// button
let button = document.createElement("button");
button.innerText = "Show Card";
container.appendChild(button);

// card holder
let cardBox = document.createElement("div");
container.appendChild(cardBox);

// card data (LOCAL IMAGES)
let cardData = [
    {
        image: "images/img1.jpg",
        heading: "HTML Mastery"
    },
    {
        image: "images/img2.jpg",
        heading: "CSS Animations"
    },
    {
        image: "images/img3.jpg",
        heading: "JavaScript DOM"
    }
];

let i = 0;

button.addEventListener("click", function(){

    cardBox.innerHTML = "";

    let card = document.createElement("div");
    card.className = "card";

    let img = document.createElement("img");
    img.src = cardData[i].image;
    img.alt = cardData[i].heading;

    let h3 = document.createElement("h3");
    h3.innerText = cardData[i].heading;

    card.appendChild(img);
    card.appendChild(h3);
    cardBox.appendChild(card);

    i++;
    if(i >= cardData.length){
        i = 0;
    }
});
