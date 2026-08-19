const API = "http://localhost:4000/inventory";

//function to get all products
async function loadProducts() {

    try{
        const response = await fetch(API);
        const products = await response.json();
        const productDiv = document.getElementById("products");

        productDiv.innerHTML = "";
        products.forEach(product=>{
            productDiv.innerHTML += `
                <div class="card">
                    <h3>${product.name}</h3>
                    <p><strong>Description:</strong> ${product.description}</p>
                    <p><strong>Price:</strong> ₹${product.price}</p>
                    <p><strong>Available:</strong> ${product.quantity}</p>

                    <div class="buttons">
                        <button onclick="buyProduct(${product.id},1)">Buy 1</button>
                        <button onclick="buyProduct(${product.id},2)">Buy 2</button>
                        <button onclick="buyProduct(${product.id},3)">Buy 3</button>
                    </div>
                </div>
            `;
        });

    }catch(err){
        console.log(err);
    }

}
//function for adding product
async function addProduct(){
    const name=document.getElementById("name").value;
    const description=document.getElementById("description").value;
    const price=document.getElementById("price").value;
    const quantity=document.getElementById("quantity").value;

    if(!name || !description || !price || !quantity){
        alert("Please fill all fields");
        return;
    }

    try{
        const response=await fetch(API,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name,
                description,
                price:Number(price),
                quantity:Number(quantity)
            })
        });

        if(response.ok){
            alert("Product Added");
            document.getElementById("name").value="";
            document.getElementById("description").value="";
            document.getElementById("price").value="";
            document.getElementById("quantity").value="";
            loadProducts();
        }else{
            alert("Failed to add product");
        }

    }catch(err){
        console.log(err);
    }
}

//function for Buying Buy Product
async function buyProduct(id,quantity){

    try{
        const response=await fetch(`${API}/${id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                quantity
            })
        });

        const data = await response.json();
        if(response.ok){
            loadProducts();
        }else{
            alert(data.message);
        }

    }catch(err){
        console.log(err);
    }
}

//load products on First Load
loadProducts();
