let obj = document.querySelector(".navbar");
let basliq = document.createElement("h1");
basliq.innerHTML = "Furniro";
let logo = document.createElement("div");
logo.innerHTML = '<img src="furniture.png" alt="">';
let links = document.createElement("ul");
let menuElements = ["Home", "Shop", "About", "Contact"];

menuElements.forEach((elementText) => {
  let li = document.createElement("li");
  let a = document.createElement("a");
  a.textContent = elementText;
  a.href = "#" + elementText.toLowerCase();
  li.appendChild(a);
  links.appendChild(li);
});
let iconsContainer = document.createElement("div");
let icons = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8n5vpWkDh69eXx07vhRLAPsC_hZomncLnlQ&s",
  "https://static.vecteezy.com/system/resources/thumbnails/020/120/837/small/search-icon-simple-style-web-searching-background-symbol-search-brand-logo-design-element-search-t-shirt-printing-for-sticker-free-vector.jpg",
  "https://cdn-icons-png.flaticon.com/512/1077/1077063.png",
  "https://cdn-icons-png.flaticon.com/512/1170/1170576.png",
];

icons.forEach((iconSrc) => {
  let iconImg = document.createElement("img");
  iconImg.src = iconSrc; 
  iconImg.alt = "icon";
  iconImg.style.width = "24px";  
  iconImg.style.height = "24px";
  iconsContainer.appendChild(iconImg);
});
obj.append(basliq, logo, links,iconsContainer);


