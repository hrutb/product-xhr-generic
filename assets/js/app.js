    let BaseURL = 'https://fakestoreapi.com';   

    let product_url = `${BaseURL}/products`; 

 const productForm  =document.getElementById('productForm'); 
 const productContainer= document.getElementById('productContainer') 
 const addproduct  =document.getElementById('addProduct'); 
 const updateproduct  =document.getElementById('updateProduct'); 
 
 const titleControl= document.getElementById('title');
 const imageControl= document.getElementById('image');
 const priceControl= document.getElementById('price');


 const spinner  =document.getElementById('spinner'); 

function snackbar(msg,icon){ 
            swal.fire({ 
                title:msg,
                icon:icon,
                timer:3000
            })
}



 function makeApiCall(methodName,api_url,body=null,successCb,errorCb){ 
        body=body ? JSON.stringify(body): null ; 
           spinner.classList.remove('d-none')
         let xhr= new XMLHttpRequest() ; 
             xhr.open(methodName,api_url,true) //it initializes the newly created request        
             xhr.setRequestHeader('content-type','application/json');
             xhr.setRequestHeader('Auth','Get token from'); // sets the value of na HTTP request header               

             xhr.send(body)
             xhr.onload = function(){ 
                let res = JSON.parse(xhr.response);
                
                if(xhr.status>=200 && xhr.status<=299){
                    if(methodName==='GET'){ 
                        successCb(res);
                    
                        $(function () {
                            $('[data-toggle="tooltip"]').tooltip()
                            })
                    
                        }else if(methodName==='POST'){ 
                         let obj = {...JSON.parse(body),id:res.id}; 
                          successCb(obj);
                         
                          $(function () {
                            $('[data-toggle="tooltip"]').tooltip()
                            })

                    }else if(methodName==='PATCH' || methodName==='PUT'){ 
                           successCb(JSON.parse(body));
                   
                           $(function () {
                            $('[data-toggle="tooltip"]').tooltip()
                            })
                   
                        }else{ 
                          successCb() ;
                    }
                   spinner.classList.add('d-none');
                }else{ 
                   spinner.classList.add('d-none');
                   
                   errorCb(res);
                } 
             }

             xhr.onerror =function (){ 
                spinner.classList.add('d-none');
                errorCb(xhr);
             }
}






function createCard(arr){
      let  res = '';
      arr.forEach(ele=>{ 
           res +=`<div class="col-md-4 mb-4" id=${ele.id}>
                    <div class=" card productCard">
                        <div class="card-header"  data-toggle="tooltip" data-placement="top" title="${ele.title}">
                            <h4>Name:<span>${ele.title}</span></h4>
                            <h5><span class="bg-info">${ele.price}$</span></h5>
                        </div>
                        <div class="card-body text-center">
                            <img src="${ele.image}" alt="">
                        </div>
                        <div class="card-footer d-flex justify-content-between ">
                            <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-info">Edit</button>
                            <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger" >Delete</button>

                        </div>
                </div>
             </div>`

          productContainer.innerHTML =res ;

      }) 
}




makeApiCall('GET',product_url,null,createCard,snackbar);








function onSubmit(eve){
          eve.preventDefault(); 

     let newObj= { 
              title:titleControl.value ,
              price:priceControl.value ,
              image:imageControl.value
     }
 
     makeApiCall('POST',product_url,newObj,createSingleCard,snackbar)
} 


function createSingleCard(newObj){
            let div= document.createElement('div');
              div.id= newObj.id; 
              div.className = 'col-md-4 mb-4';
              div.innerHTML= `<div class=" card productCard">
                        <div class="card-header"  data-toggle="tooltip" data-placement="top" title="${newObj.title}">
                            <h4>Name:<span>${newObj.title}</span></h4>
                            <h5><span class="bg-info">${newObj.price}$</span></h5>
                        </div>
                        <div class="card-body text-center">
                            <img src="${newObj.image}" alt="">
                        </div>
                        <div class="card-footer d-flex justify-content-between ">
                            <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-info">Edit</button>
                            <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger" >Delete</button>

                        </div>
                </div>`;

             snackbar('prodcut added successfully...!','success');
         productContainer.prepend(div);       
}



function onRemove(ele){ 
        let removeId= ele.closest('.col-md-4').id; 
         localStorage.setItem('removeId', removeId);
        let  removeUrl = `${BaseURL}/products/${removeId}`;

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
            }).then((result) => {
            if (result.isConfirmed) { 

                makeApiCall('DELETE',removeUrl, null,removeCallback,snackbar);
               snackbar(' product deleted Successfully','success');
               }
            });

}

function removeCallback(){ 
      let remove  =localStorage.getItem('removeId');
      document.getElementById(remove).remove(); 
}




function onEdit(ele){ 
    let editId= ele.closest('.col-md-4').id;
    localStorage.setItem('editId',editId);
    let editurl = `${BaseURL}/products/${editId}`;

      makeApiCall("GET", editurl,null,editProduct,snackbar);
     document.querySelectorAll('.btn-outline-danger').forEach(btn=>{ 
             btn.disabled =true ;
     })
} 


function editProduct(editObj){ 
     titleControl.value = editObj.title; 
     priceControl.value = editObj.price;        
     imageControl.value = editObj.image;
     
     addproduct.classList.add('d-none');
     updateproduct.classList.remove('d-none');
     window.scrollTo({top:0,behavior:'smooth'});


     
}



function onUpdate(){
      let updateId= localStorage.getItem('editId');
      let updateUrl = `${BaseURL}/products/${updateId}`;
    
     let updateObj= { 
               title:titleControl.value ,
               price:priceControl.value ,
              image:imageControl.value
          }
     makeApiCall('PATCH', updateUrl,updateObj,updateProduct,snackbar);
      snackbar('udpateed successfully','success');
       document.querySelectorAll('.btn-outline-danger').forEach(btn=>{ 
             btn.disabled =false ;
     })
    }


  function updateProduct(updateObj) { 
         let updateId = localStorage.getItem('editId');
          let div= document.getElementById(updateId);
             div.innerHTML= `<div class=" card productCard">
                                <div class="card-header"  data-toggle="tooltip" data-placement="top" title="${updateObj.title}">
                                    <h4>Name:<span>${updateObj.title}</span></h4>
                                    <h5><span class="bg-info">${updateObj.price}$</span></h5>
                                </div>
                                <div class="card-body text-center">
                                    <img src="${updateObj.image}" alt="">
                                </div>
                                <div class="card-footer d-flex justify-content-between ">
                                    <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-info">Edit</button>
                                    <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger" >Delete</button>

                                </div>
                            </div>`

      addproduct.classList.remove('d-none');
     updateproduct.classList.add('d-none');
      productForm.reset();
     div.scrollIntoView({block:'center',behavior:'smooth'})
  } 

productForm.addEventListener('submit', onSubmit); 

updateproduct.addEventListener('click', onUpdate);