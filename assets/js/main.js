const getProducts = async(category)=>{
    let response;
    if(category=="all") response = await axios.get("https://dummyjson.com/products?limit=10");
    else {
        response = await axios.get(`https://dummyjson.com/products/category/${category}?limit=10`);
    }
    if(response.status==200)
        return response;
}

const displayProducts = async(category="all")=>{
    const response = await getProducts(category);

    const result = response.data.products.map(product=>{
        return`<div class="col-xl-3 col-lg-4 col-md-6 col-sm-12">
        <div class="card_parent"><div class="card text-white" style="width: 18rem">
          <img src="${product.thumbnail}" class="card-img-top" alt="" />
          <div class="card-body position-relative">
            <h5 class="card-title">${product.title}</h5>
            <p class="card-text pt-3">${product.description}</p>
            <div class="d-flex justify-content-between">
            <span class="price">Price : <span>${product.price}</span></span>
            <span class="rate">Rate : ${product.rating}</span>
            </div>
            <div class="Btns d-flex position-absolute">
            <a href="./details.html?${product.id}" target="_blank" class="btn details_btn bg_primaryColor fw-normal rounded-end-0">Details</a>
            <button class="btn delete_btn rounded-start-0 fw-normal" onclick="deleteProduct(${product.id})">Delete</button>
            </div>
          </div>
        </div></div>
        </div>`
    }).join(' ');

    document.querySelector(".products .row").innerHTML =result;
}
displayProducts();

const getCategories = async()=>{
    const response = await axios.get("https://dummyjson.com/products/category-list");
    if(response.status==200)
        return response;
}
const displayCategories = async()=>{
    const response = await getCategories();
    const result = response.data.map(category=>{
        return `<option value="${category}">${category}</option>`
    }).join(' ');

    document.querySelector(".category_form_select").innerHTML=result+`<option value="all">all</option>`; 
}
displayCategories();

document.querySelector(".category_form_select").addEventListener("change", e=>{
    displayProducts(e.target.value);
})

const deleteProduct = async(id)=>{
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then(async(result) => {
  if (result.isConfirmed) {
    const response = await axios.get(`https://dummyjson.com/products/${id}`);
    displayProducts();
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
}