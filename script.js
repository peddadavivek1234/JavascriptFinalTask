/*

//Task1

let container = document.querySelector("#products-container")

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(product =>{
            let card = document.createElement("div");

        card.className = "product-card"

        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">

            <h2>${products.title}</h2>

            <p><strong>Price: </strong>${product.price}</p>

            <p>Category: ${product.category}</p>

            <p>Rating: ${product.rating.rate}</p>
        `
        container.append(card)
        })
    })

    .catch(error => {
        console.log("Error fetching products: ",error)
    })

*/

/*

//Task 2

let container = document.querySelector("#product-container")

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(product => {
            let card = document.createElement("div")

            card.className = "product-card"

            card.innerHTML = `
                <h2>Title: ${product.title}</h2>

                <p>Description: ${product.Description.slice(0,50)}</p>

                <p>Price: ${product.price}</p>
            `

            container.append(card)
        })
    })

    .catch(error => {
        console.log("Error: ",error)
    })


*/

/*

//Task 3:

let container = document.querySelector(".api")

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(product => {
            let div = document.createElement("div")

            div.innerHTML = `
                <h2>Product: ${product.title}</h2>

                <p>Price: ${product.price}</p>

                <p>Category: ${product.category}</p>

                <br>

                <img src="${product.image}" alt="${product.title}">
            `

            container.append(div)
        })
    })

    .catch(error => {
        console.log("Eror: ",error)
    })

*/

/*

//Task 4:

let gallery = document.querySelector(".gallery")

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(product => {
            let image = document.createElement("img")

                image.src = product.image
                image.alt = product.title

                gallery.append(image)
        })
    })

    .catch(error => {
        console.log("Error: ",error)
    })

*/

/*

//Task 5:

let container = document.querySelector(".products")

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(product => {
            let div = document.createElement("div")

            div.innerHTML = `
                <p>Title: ${product.title}</p>
                <p>Category: ${product.category}</p>
                <p>Prie: ${product.price}</p>

                <hr>
            `

            container.append(div)
        })
    })

    .catch(error => {
        console.log("Error: ",error)
    })

*/

/*

//Task 6
let container = document.querySelector(".products")

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach (c =>{
            let div = document.createElement('div')

            div.className = "product"

            div.innerHTML = `
                <h2>${c.title}</h2>
                <img src="${c.image}" alt="${c.title}">

                <p>Description: ${c.description}</p>

                <p class="price">Price: ${c.price}</p>

                <p class="rating">Rating: ${c.rating.rate}</p>
            `

            container.append(div)
        })
    })

    .catch(error => {
        console.log("Error: ",error)
    })


*/

/*

//Task 7:

let container = document.querySelector(".products")

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(c => {
            let div = document.createElement("div")

            div.className = "product"

            div.innerHTML = `
                <h2>Product: ${c.title}</h2>

                <p>Rating ${c.rating.rate}</p>

                <p>Revies: ${c.rating.count}</p>
            `

            container.append(div)
        })
    })

    .catch(error => {
        console.log("Eoor: ",error)
    })

*/

/*

//Task 8
let container = document.getElementById("products")

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(c => {
            let div =document.createElement("div")

            div.className = "product";

            div.innerHTML = `
                <h2>Title: ${c.title}</h2>

                <p>Description: ${c.description.slice(0,20)}</p>
            `

            container.append(div)
        })
    })

    .catch(error => {
        console.log("Error: ",error)
    })


*/

/*

//Task 9

let container = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(c => {
            let div = document.createElement("div")

            div.className = "product"

            div.innerHTML = `
                <h2>${c.title}</h2>

                <img src="${c.image}" aly="c.title">

                <button>But for ${c.price}</button>
            `

            container.append(div)
        })
    })

    .catch(error => {
        console.log("Error: ",error)
    })


*/

/*

//Task 10

let container = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(c => {
            let div = document.createElement("div");

            div.className = "product"

            div.innerHTML = `
                <img src="${c.image}" alt="${c.title}">

                <h2>Title: ${c.title}</h2>

                <p>Category: ${c.category}</p>

                <p>Description: ${c.description}</p>

                <p>Price: $${c.price}</p>

                <p>Rating: ${c.rating.rate}</p>

                <p>Reviews: ${c.rating.count}</p>

                <button>Buy Now</button>
            `

            container.append(div)
        })
    })

    .catch(error => {
        console.log("Error: ",error);
    })

*/



//Task 10 Bonous Task

let container = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(c => {
            let div = document.createElement("div")

            div.className = "product"

            div.innerHTML =`
                <img src="${c.image}" alt="${c.title}">

                <h2>Title: ${c.title}</h2>

                <p>Category: ${c.category}</p>

                <p><strong>Description: </strong> ${c.description}</p>

                <p>price: ${c.price}</p>

                <p>Rating: ${c.rating.rate}</p>

                <p>Reviews: ${c.rating.count}</p>

                <button>Buy Now</button>
            `

            container.append(div)
        })
    })

    .catch(error => {
        console.log("Error: ",error)
    })