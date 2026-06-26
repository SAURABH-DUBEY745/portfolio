console.log("Portfolio Loaded Successfully 🚀");

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.08)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});