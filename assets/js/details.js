const getDetails = async()=>{
    const id = window.location.search.substring(1); // لأنه شكل الايند بوينت المعطلا بدون اسم للبراميتر فبنوخذ ما بعد ؟
    const response = await axios.get(`https://dummyjson.com/products/${id}`);
    if(response.status==200)
        return response;
}
const displayDetails = async()=>{
    const response = await getDetails();

    const result = response.data.images.map(image=>{
        return `<div class="col-md-3 m-auto">
                      <img src="${image}" width="200" class="rounded product_img mt-5" alt="...">
                </div>`
    }).join(' ');
    document.querySelector(".details .row_image").innerHTML = result;

    const result2 = response.data.reviews.map(review=>{
        return `<div class="col-lg-3 col-md-12 col-sm-12 m-auto">
                        <div class="review d-flex flex-column gap-3 border border-1 rounded-2 p-2">
                            <span class="rate">Rating : ${review.rating}</span>
                            <p class="comment">Comment : ${review.comment}</p>
                            <span class="reviewerName">Reviewer name : ${review.reviewerName}</span>
                            <span class="reviewerEmail">Reviewer email : ${review.reviewerEmail}</span>
                            <span class="date">Date : ${review.date}</span>
                        </div>
                    </div>`
    }).join(' ');
    document.querySelector(".details .row_review").innerHTML=result2;

    for(let i in response.data.meta){
        document.querySelector(".details .metaInfo").innerHTML += `${i} : ${response.data.meta[i]}<br/>`;
    }
    

    document.querySelector(".product_title").textContent = response.data.title+' :';
    document.querySelector(".details .category").textContent += response.data.category;
    document.querySelector(".details .brand").textContent += response.data.brand;
    document.querySelector(".details .price").textContent += response.data.price;
    document.querySelector(".details .discountPercentage").textContent += response.data.discountPercentage;
    document.querySelector(".details .availabilityStatus").textContent += response.data.availabilityStatus;
    document.querySelector(".details .stock").textContent += response.data.stock;
    document.querySelector(".details .description").textContent += response.data.description;
    document.querySelector(".details .warrantyInformation").textContent += response.data.warrantyInformation;
    document.querySelector(".details .returnPolicy").textContent += response.data.returnPolicy;
    document.querySelector(".details .shippingInformation").textContent += response.data.shippingInformation;
}
displayDetails();