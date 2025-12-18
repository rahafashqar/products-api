const createProductForm = document.querySelector(".createProductForm");

createProductForm.addEventListener("submit", async (e)=>{
    e.preventDefault();


    const product = {
        title : createProductForm["title"].value,
        description : createProductForm["description"].value,
        price : createProductForm["price"].value,
        stock : createProductForm["stock"].value,
        brand : createProductForm["brand"].value,
        category : createProductForm["category"].value,
        imageURL : createProductForm["imageURL"].value,
    }

    const response = await axios.post("https://dummyjson.com/products/add", product);
    
    if (response.status === 201) {
      Swal.fire({
        title: "Product added successfully!",
        icon: "success",
        draggable: true
      });
      e.target.reset();
    }
    else{
      Swal.fire({
        title: "Something went wrong",
        text: "Product was not added",
        icon: "error"
    });}
})