
let accesskey="lPig1r8j3LdOIGHvCqkelprqLlc5EPzVRMOLujp6MVk";
let gridContainer=document.querySelector(".grid-container");
let searchBar = document.querySelector(".search-bar");
let searchBtn = document.querySelector(".search-btn");



page=1;
value="cars";
async function dataGetter(){
    value=searchBar.value;
    let url=`https://api.unsplash.com/search/photos?page=${page}&query=${value}&client_id=${accesskey}`;
    let response= await fetch(url);
    let data = await response.json();
    let array=data.results;
    console.log(array);
    gridContainer.innerHTML="";
    array.map((oneValue)=>{
        let card=document.createElement("div");
        card.className="card";
        let image=document.createElement("img");
        image.id = "image";
        image.src=oneValue.urls.small;
        let span=document.createElement("span");
        span.id = "title1";
        span.innerHTML=oneValue.alt_description;
        gridContainer.append(card);
        card.append(image);
        card.append(span);
    });
};
dataGetter();
searchBtn.addEventListener("click",dataGetter);