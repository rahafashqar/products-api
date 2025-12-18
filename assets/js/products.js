const getProducts = async (page,sortBy,orderBy)=>{
    const skip = (page-1) * 30;
    const response = await axios.get(`https://dummyjson.com/products?limit=30&skip=${skip}&sortBy=${sortBy}&order=${orderBy}`);
    if(response.status==200)
        return response
}
let currentPage=1;//عشان استخدمها في ايفينت ليسنر للسيليكت
const displayProducts = async(page=1,sortBy='',orderBy='asc')=>{
    currentPage=page;
    const response = await getProducts(currentPage,sortBy,orderBy);
    const noOfPages = Math.ceil(response.data.total/30);

    const result = response.data.products.map(product=>{
        return `<div class="col-xl-3 col-lg-4 col-md-6 col-sm-12">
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

    document.querySelector(".products .row").innerHTML = result;
    if(searchFlag) return;
    let PaginationLink = '';

    if(page!=1)
        PaginationLink+=`<li class="page-item"><button class="page-link" onclick="displayProducts(${page-1},'${sortBy}')">Previous</button></li>`
    else
        PaginationLink+=`<li class="page-item"><button class="page-link" disabled)">Previous</button></li>`

    for(let i=1 ; i<=noOfPages ; i++){
        if(i==1 || i==noOfPages || (i>= page-1 && i<= page+1))
        PaginationLink+=`<li class="page-item"><button class="page-link ${page==i?"active": ""}" onclick="displayProducts(${i},'${sortBy}')">${i}</button></li>`
    }

    if(page!=noOfPages)
        PaginationLink+=`<li class="page-item"><button class="page-link" onclick="displayProducts(${parseInt(page)+1},'${sortBy}')">Next</button></li>`
    else
        PaginationLink+=`<li class="page-item"><button class="page-link" disabled)">Next</button></li>`

    document.querySelector(".products .pagination").innerHTML = PaginationLink;
}
displayProducts();

let sortBy;
document.querySelector(".products .select-sort").addEventListener("change",async(e)=>{
    sortBy=e.target.value;
    displayProducts(currentPage,sortBy,orderBy)
})
let orderBy;
document.querySelector(".products .select-order").addEventListener("change",async(e)=>{
    orderBy=e.target.value;
    displayProducts(currentPage,sortBy,orderBy)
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

let searchFlag = false; //عشان اذا كنا في وضع البحث نخفي التنقل بين الصفحات (الباجنيشين)
document.querySelector(".products .search_input").addEventListener("input" ,async e=>{
    if(e.target.value.trim() == "") {
        searchFlag = false;
        displayProducts();
        return;}

    searchFlag = true;
    const response = await axios.get(`https://dummyjson.com/products/search?q=${e.target.value}`);

    const result = response.data.products.map(product=>{
        return `<div class="col-xl-3 col-lg-4 col-md-6 col-sm-12">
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

    document.querySelector(".products .row").innerHTML = result;
    document.querySelector(".products .pagination").innerHTML =""; //اخفينا الباجنيشين في وضع البحث
})
