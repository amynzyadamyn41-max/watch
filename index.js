let image=document.querySelector(".image");
function change(main)
{
    image.src=main
}
let allpage=document.querySelector(".all-page")
let imgblack=document.getElementById("black");
imgblack.addEventListener("click",function()
{
    allpage.style.backgroundImage='url("img/background-black.png")';
})
let imgsilver=document.getElementById("silver");
imgsilver.addEventListener("click",function()
{
    allpage.style.backgroundImage='url("img/background-silver.png")';
})
let imggold=document.getElementById("gold");
imggold.addEventListener("click",function()
{
    allpage.style.backgroundImage='url("img/background-gold.png")';
})
let imhblue=document.getElementById("blue");
imhblue.addEventListener("click",function()
{
    allpage.style.backgroundImage='url("img/background-blue.png")';
})
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};
ScrollReveal().reveal(".image", {
  ...scrollRevealOption,
  origin: "right",
  delay:2000
});
ScrollReveal().reveal(".content h1", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".content a", {
  ...scrollRevealOption,
  delay: 1500,
});
ScrollReveal().reveal(".navbar", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal("#icons", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".content-image .finale", {
  ...scrollRevealOption,
  origin: "bottom",
  delay:2000
});




