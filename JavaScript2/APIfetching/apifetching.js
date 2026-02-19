let api=fetch("https://api.github.com/users");
let jsonData=api.then(res=>
{
    // console.log(res);
    return res.json();
})
jsonData.then(data => 
{
        // console.log(data);
        let imageContainer = document.getElementById("container");
        data.map(
          (user) =>
            (imageContainer.innerHTML += `<img src=${user.avatar_url} alt=${user.login}>`)
        );
});

//category : "men's clothing"
let productapi= fetch("https://fakestoreapi.com/products");
console.log(productapi);// ok: true;

productapi
  .then((res) => res.json())
  .then((product) => {
    console.log(product);
    let maleClothingProducts=document.getElementById("mens");
    product
      .filter((prod) => prod.category === "men's clothing")
      .map(male=> maleClothingProducts.innerHTML+=`<img src=${male.image} alt=${male.title}>`);
  });
  productapi.catch(err=>console.log(err));