var productName=document.getElementById('productName')
var productPrice=document.getElementById('productPrice')
var productCategory=document.getElementById('productCategory')
var productImage=document.getElementById('productImage')
var productDesc=document.getElementById('desc')
var addBtn=document.getElementById('addBtn')
var resrtBtn=document.getElementById('resrtBtn')

addBtn.onclick=addproduct;


resrtBtn.onclick=
var productlist=[]
function addproduct(){
    var product={
        proname:productName.value ,
        proprice:productPrice.value,
        proCategory:productCategory.value,
        proimge:productImage.value,
        proDesc:productDesc.value,
    }
    productlist.push(product)
    console.log(product)
    console.log(productlist)
    displayproduct()
}



function displayproduct(){
    var cartoon=``;
    for(var i=0;i<productlist.length;i++){
        cartoon +=`
        <div class="col-md-3 col-sm-6">
<div class="product">
  <img src="./img/work-6.jpg" class="w-100" />
  <div class="product-details p-2 border">
    <h2 class="h4">${productlist[i].productName}</h2>
    <p class="text-secondary border-bottom pb-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, veniam nisi hic pariatur voluptatem modi!
    </p>
    <p><span class="fw-bold">Price</span><span class="text-secondary">100000</span></p>
    <p><span class="fw-bold">Category</span><span class="text-secondary">TV</span></p>
  </div>
</div>
</div>  
        `

    }

    document.getElementById('rowBody').innerHTML=cartoon
}