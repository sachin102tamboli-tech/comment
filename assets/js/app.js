const cl = console.log

const commentForm = document.getElementById('commentForm')
const nameControl = document.getElementById('name')
const bodyControl = document.getElementById('body')
const emailControl = document.getElementById('email')
const commentId = document.getElementById('commentId')
const commentContainer = document.getElementById('commentContainer')
const addComment = document.getElementById('addComment')
const updtComment = document.getElementById('updtComment')
const spinner = document.getElementById('spinner')

let baseUrl = "https://comment-fcc45-default-rtdb.asia-southeast1.firebasedatabase.app"
let postUrl = `${baseUrl}/comment.json`

let commentArr = []

function tooltip(){
    $(function () {
  $('[data-toggle="tooltip"]').tooltip()
})
}

function snackbar(msg,icon){
    Swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}
function getComment(dat){
    fetch(postUrl, {
        method : 'GET',
        body : JSON.stringify(dat),
        headers : {
            'content-type' : 'Application/json',
            'Authorization' : 'get- your-token'
        }
    })
    .then(res=>{
        return res.json(),
    })
    .then(data=>{
    for (const key in data) {
        commentArr.unshift({...data[key], id:key})

                
    }
        commentOnUi(commentArr)
    })
    .catch(resp=>{
        snackbar(resp,'error')
    })
    .finally()
}
getComment()
function commentOnUi(arr){
    let result= ''
    arr.forEach(obj => {
        result += `<div class="col-md-4 mb-3" id = ${obj.id} >
                    <div class="card ">
                        <div class = "card-header" data-toggle="tooltip" data-placement="top" title="">
                            <h3>${obj.name}</h3>
                            </div>        
                        <div class="card-body">
                            <p>${obj.body}</p>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-sm btn-outline-primary" onClick = "onEdit(this)">Edit</button>
                            <button class="btn btn-sm btn-outline-danger" onClick = "onRemove(this)">Remove</button>

                        </div>
                    </div> 
                </div>`
    });
    commentContainer.innerHTML = result
}

function createComment(eve){
    eve.preventDefault()

    let newObj={
        name : nameControl.value,
        body : bodyControl.value,
        email : emailControl.value,
        commentId : commentId.value
    }
    fetch(postUrl, {
        method : 'POST',
        body : JSON.stringify(newObj),
        headers : {
            'content-type' : 'Application/json',
            'Aothorization' : 'bearer your-token'
        }
    })
    .then(res =>{
        return res.json()
    })
    .then(data =>{
        newObj.id = data.name
        createCard(newObj)
    })
    .catch(res=>{
        snackbar('Something Went Wrong', 'error')
    })
    .finally()
}

function createCard(ele){
    let div = document.createElement('div')
    
    
    div.className = "col-md-4 mb-3"
    div.innerHTML = `
                        <div class="card ">
                            <div class = "card-header" data-toggle="tooltip" data-placement="top" title="">
                                <h3>${ele.name}</h3>
                            </div>        
                            <div class="card-body">
                                <p>${ele.body}</p>
                            </div>
                            <div class="card-footer d-flex justify-content-between">
                                <button class="btn btn-sm btn-outline-primary" onClick = "onEdit(this)">Edit</button>
                                <button class="btn btn-sm btn-outline-danger" onClick = "onRemove(this)">Remove</button>

                            </div>
                        </div>`
                    commentContainer.prepend(div)
                    commentForm.reset()    
                    snackbar(`Record ${ele.name} Added Successfully`, 'success')
}

function onEdit(ele){
    let editId = ele.closest('.col-md-4').id

    localStorage.setItem('editId', editId)
    spinner.classList.remove('d-none')
    let editUrl =`${baseUrl}/comment/${editId}.json`
    
    fetch(editUrl,{
        method : 'GET',
        body : null,
        headers : {
            'content-type' : 'Application/json',
            'Authorization' : 'get-your-token'
        }    
    })
    .then(res =>{
        return res.json()
    })
    .then(data=>{
        fetchOnui(data)
    })
    .catch(res=>{
        snackbar(res, 'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}

function fetchOnui(data){
    let editId = localStorage.getItem('editid')

    nameControl.value = data.name
    bodyControl.value = data.body
    emailControl.value = data.email
    commentId.value = data.commentId

    addComment.classList.add('d-none')
    updtComment.classList.remove('d-none')
    
}

function updateOnui(res){
    let updateId = localStorage.getItem('editId')
    spinner.classList.remove('d-none')
    let updatedObj = {
        name : nameControl.value,
        body : bodyControl.value,
        email : emailControl.value,
        commentId : commentId.value    
    }

    let updtUrl = `${baseUrl}/comment/${updateId}.json`

    fetch(updtUrl,{
        method : 'PUT',
        body : JSON.stringify(updatedObj),
        headers : {
            'content-type' : 'Application/json'
        }
    })
    .then(res =>{
        return res.json()
    })
    .then(data=>{
        update(updatedObj)
    })
    .catch(err =>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}

function update(data){
    let updateId = localStorage.getItem('editId')

    let div = document.getElementById(updateId)
    div.className = "col-md-4 mb-3"
    div.innerHTML = `   <div class="card">
                            <div class = "card-header" data-toggle="tooltip" data-placement="top" title="">
                                <h3>${data.name}</h3>
                            </div>        
                            <div class="card-body">
                                <p>${data.body}</p>
                            </div>
                            <div class="card-footer d-flex justify-content-between">
                                <button class="btn btn-sm btn-outline-primary" onClick = "onEdit(this)">Edit</button>
                                <button class="btn btn-sm btn-outline-danger" onClick = "onRemove(this)">Remove</button>

                            </div>
                        </div>`
                    addComment.classList.remove('d-none')
                    updtComment.classList.add('d-none')
                    commentForm.reset()
                    snackbar(`Record ${data.name} Updated Successfully`, 'success')
                    tooltip()
}

function onRemove(res){
    let removeId = res.closest('.col-md-4').id
    spinner.classList.remove('d-none')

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
    localStorage.setItem('removeId',removeId)
    let removeUrl = `${baseUrl}/comment/${removeId}.json`

    fetch(removeUrl,{
        method : 'DELETE',
        body : null,
        headers : {
            'content-type' : 'Application/json',
            'Authorization' : 'get-your-token'
        }
    })
    .then(resp =>{
        return resp.json()
    })
    .then(data=>{
        document.getElementById(removeId).remove()
    })
    .catch(err=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}
})
}
addComment.addEventListener('submit',createComment)
updtComment.addEventListener('click', updateOnui)