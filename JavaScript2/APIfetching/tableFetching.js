let tableHeadData = ["Id", "name", "username", "email", "address", "geo"];
let tableHead = document.getElementById("thead");
let tableBody = document.getElementById("tbody");

let api = fetch("https://jsonplaceholder.typicode.com/users");
tableHeadData.map((res) => (tableHead.innerHTML += `<th>${res}</th>`));
api
  .then((res) => res.json())
  .then(() => {
    console.log(pro);
    pro.slice(0,5).map(
      user =>
        (tableBody.innerHTML += `<tr>
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.username}</td>
    <td>${user.email}</td>
    <td>${user.address.street},${user.address.suite},
    <br>
    ${user.address.city}-${user.address.zipcode}</td>
    <td>Long:${user.address.geo.lat},Long:${user.address.geo.lng}</td>
    </tr>`)
    );
  });
/*
let divEle=document.getElementById("divEle");


let api = fetch("https://jsonplaceholder.typicode.com/users");
api
  .then((res) => res.json())
  .then((pro) =>
    // console.log(pro);
    pro.map(
      (user) =>
        (divEle.innerHTML += `<div>
        <h4>${user.name}</h4>
        <p>${usepror.company.name}</p>
        <a href="#">${user.email}</a>
        </div>
        `)
    )
  );*/