let header = document.createElement("h1");
let image = document.createElement("img");
let div = document.createElement("div");
let hp = document.createElement("p");
let p = document.createElement("p");

let baseNode = {
    imageSrc: "Gates.jpg",
    text: "Enter or Return?",
    choices: ["Enter", " Return "]
};

let storyNode = [{
    src: "Lake.jpg",
    text: "Lake of Fire",
    choices: ["Enter ", " Return "] 
}, {
    src: "Scarlet_Devil_Mansion.webp",
    text: "Scarlet Mansion",
    choices: ["Enter", " Return"]
}, {
    src: "Halls.jpg",
    text: "Mansion Halls",
    choices: ["Go Up The Stairs", " Go Down The Hall", " Return"]
}, {
    src: "Path.png",
    text: "Mansion Hallway",
    choices: ["Go in a random door", " Return"]
}]


document.body.appendChild(header);
document.body.appendChild(hp);
document.body.appendChild(div);
div.appendChild(image);
document.body.appendChild(p)

header.innerHTML = "Abandon All Hope, Ye Who Enter Here";
hp.innerHTML = baseNode.text;
header.style.textAlign = "center";
hp.style.textAlign = "center";
p.style.textAlign = "center";
header.style.fontFamily = "Impact, Charcoal, Serif";
image.src = baseNode.imageSrc;
div.style.display = "flex";
div.style.justifyContent = "center"; 
div.style.alignItems = "center";
div.style.marginTop = "50px";
image.style.maxHeight = "500px";
image.style.maxWidth = "350px";
p.innerHTML = baseNode.choices

document.body.style.backgroundColor = "#EECBA1";

function displayNode(node) {
    hp.innerHTML = node.text
    image.src = node.src
    p.innerHTML = node.choices


}