const mban = document.getElementById("mainbanner");

if (mban) {
    mban.style.backgroundImage = "url('assets/images/kudla.jpg')";
    mban.style.backgroundSize = "cover";
    mban.style.backgroundPosition = "center";
    mban.style.backgroundRepeat = "no-repeat";
    mban.style.opacity = 0.25;
}





// Sample featured posts
const posts = [
    {title: "Panambur Beach", author: "Ravi", date: "5 Nov 2025",image:"assets/images/panambur.jpg",blog:"Panambur Beach is one of the cleanest and most peaceful beaches in Kudla.I visited during the evening when the sky was turning orange and pink.The cool breeze, sound of the waves, and the soft sand made the place feel magical."},
    {title: "Mangalore Buns Guide", author: "Sneha", date: "7 Nov 2025",image:"assets/images/buns.jpeg",blog:"Mangalore Buns are a famous breakfast dish made from sweet banana dough.They are soft, fluffy, slightly sweet, and usually served with coconut chutney."},
];






const featuredDiv = document.getElementById("featured-posts");
if (featuredDiv) {
    posts.forEach(p => {
        featuredDiv.innerHTML += `<div><h3>${p.title}</h3><p>${p.author} • ${p.date} <div><img src=${p.image}></img></div></p></div>`;
    });
}

// Blog Page Content
const blogDiv = document.getElementById("blog-container");
if (blogDiv) {
    posts.forEach(p => {
        blogDiv.innerHTML += `<div><h3>${p.title}</h3><p>${p.author} • ${p.date}</p><div><img src=${p.image}></img></div><p>Title: ${p.title}
Author: ${p.author}
Date: ${p.date}

Content:${p.blog}
</p></div>`;
    });
}






// Destinations
const destinations = [{ name:"Tannirbhavi Beach",image:"assets/images/tannirbhavi.jpg",dis:"Tannirbavi Beach is a peaceful and scenic shoreline in Mangalore known for its clean sands, calm waves, and beautiful sunsets. It’s a great place for relaxing walks, photography, and spending quiet evenings by the sea."}, {name:"Kadri Temple",image:"assets/images/Kadri-Shree-Manjunatha-Temple-268x300.jpg",dis:"Kadri Temple is one of the oldest and most sacred temples in Mangalore, dedicated to Lord Manjunatha. Known for its historic bronze statues, natural spring ponds (the Kashi Bhageerathi Theertha), and beautiful hill surroundings, it attracts devotees and tourists throughout the year."}, {name:"Pilikula Park",image:"assets/images/pillikula.jpg",dis:"Pilikula is a major nature and cultural park that includes a zoo, botanical garden, lake, science center, heritage village, and golf course. It’s one of the best places in Mangalore for family outings, education, and experiencing local wildlife and culture."}];

const destDiv = document.getElementById("destination-list");
if (destDiv) {
    destinations.forEach(d => {
        destDiv.innerHTML += `<div><h3>${d.name}</h3><p>${d.dis}</p>
        <div style="width=10%"><img src=${d.image} /></div>
        </div>`;
    });
}



// Guides
const guides = [
    {name: "Manoj", skill: "Beach & Food Guide",image:"assets/images/manoj.jpg"},
    {name: "Anita", skill: "Heritage & Culture Guide",image:"assets/images/anita.webp"}
];

const guideDiv = document.getElementById("guide-section");
if (guideDiv) {
    guides.forEach(g => {
        guideDiv.innerHTML += `<div><h3>${g.name}</h3><p>${g.skill}</p><div><img width="10%" src=${g.image} /> </div></div>`;
    });
}
let email= document.getElementById("email");

function mesg()
{       if(email.value=="")
{
    alert("please enter your email");
}
else{
    alert("Subscribed successfully");
}

}
let search = document.getElementById("s");
function find(){
    alert("UNDER DEVELOPMENT.... THIS FEATURE WILL BE AVAILABLE SOON...");
}