let footerData = {
  footerAbout: [
    "Channels",
    "About Us",
    "Help Center",
    "Privacy Policy",
    "Terms of Use",
    "Preferences",
    "Do not Sell or Share my Personal Information",
  ],
  footerContent: [
    {
      title: "Popular Tv Shows",
      items: [
        "Mahabharat",
        "Kahan ho Tum",
        "Jhansi ki Rani",
        "Kumkum Bhagya",
        "Kundali Bhagya",
      ],
    },
    {
      title: "Premium Movies",
      items: [
        "Mrs",
        "RRR",
        "Banda",
        "The Kerala story",
        "Logout",
      ],
    },
    {
      title: "Popular LIVE TV Channels",
      items: [
        "Zee News",
        "Zee Tv HD",
        "&Tv HD",
        "KZee Marathi HD",
      ],
    },
    {
      title: "Popular Web Series",
      items: [
        "Taj",
        "Duranga 2",
        "The Broken News",
        "Black widows",
        "Mithya",
        "Pitchers"
      ],
    },
    {
      title: "Bollywood Top Celebrities",
      items: [
        "Vicky Kaushal",
        "Sunny Deol",
        "Kangana Rajput",
        "Kriti Kulkalni",
        "Amitabh Bachchan",
      ],
    },
    {
      title: "Games & News",
      items: [
        "Blogs",
        "Web Stories",
        "ILT20 2025",
        "Dubai Capitals",
        "Mi Emirates",
      ],
    },
  ],
};

let footerAbout = document.getElementById("footerAbout");
footerData.footerAbout.map(abt=>footerAbout.innerHTML+=`<li>${abt}</li>`)

let footerContent=document.getElementById("footerContent");
footerData.footerContent.map(res=>{
  // console.log(res.title);
  // console.log(res.items);
  // res.items.map(item=>console.log(item))
});

footerData.footerContent.map(res=>footerContent.innerHTML+=
  `<div>
      <h4>${res.title}</h4>
      <ul>${res.items.map(item=>`<li>${item}</li>`).join("")}</ul>
  </div>`
);
