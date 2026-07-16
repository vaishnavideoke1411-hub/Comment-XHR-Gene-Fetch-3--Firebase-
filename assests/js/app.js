const cl = console.log;

const commentForm = document.getElementById('commentForm')
const email = document.getElementById('email')
const name = document.getElementById('name')
const body = document.getElementById('body')
const postId = document.getElementById('postId')
const addcomment = document.getElementById('addcomment')
const updatecomment = document.getElementById('updatecomment')
const spinner = document.getElementById('spinner')

let commentArr = []

let Base_url ='https://vaishnavisd-29d48-default-rtdb.asia-southeast1.firebasedatabase.app'

function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}



function tooltip(){
    $(function () {
        $('[data-toggle="tooltip"]').tooltip()
    })
}

function fetchcomment(){
    spinner.classList.remove('d-none')

    let postUrl = `${Base_url}/comments.json`

    fetch(postUrl,{
        method : 'GET',
        body : null,
        headers :{
            "Content-Type" : "Application/json",
            Auth : "Token js"
        }
    })

    .then((res)=>{
        return res.json()

    })

    .then((data) =>{
        for (const key in data) {
           commentArr.unshift({...data[key],id:key})

        }
        CreateCards(commentArr)
    })

    .catch((err) =>{
        snackbar(err,'error')
    })

    .finally(() =>{
        spinner.classList.add('d-none')
    })

}
fetchcomment()


function CreateCards(Arr){
    let result =``

    Arr.forEach(ele => {
        result +=`<div class="col-md-6 my-4" id=${ele.id}>
					<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.email}">
                        <h2>${ele.email}</h2>
                        </div>
					
                        <div class="card-body">
                            <h3>Name : ${ele.name} </h3>
                            <strong>PostID : ${ele.postId}</strong>
                            <p class="font-italic">${ele.body}</p>
                        </div>

                        <div class="card-footer d-flex justify-content-between">

                            <button class="badge-pill btn btn-sm btn-success" onclick="onEdit('${ele.id}')">Edit</button>
                            <button class="badge-pill btn btn-sm btn-danger" onclick="onRemove('${ele.id}')">Remove</button>

                        </div>
				    </div>
                </div>`
    });

    const commentContainer = document.getElementById('commentContainer')
    commentContainer.innerHTML =result

    tooltip()
}


function onsubmithandl(ele){
    
    spinner.classList.remove('d-none')
    ele.preventDefault()

    let newComment={
        name : name.value,
        email : email.value,
        body :body.value,
        postId : postId.value
    }

    let postUrl = `${Base_url}/comments.json`

    fetch(postUrl,{
        method : 'POST',
        body :JSON.stringify(newComment),
        headers : {
             "Content-Type" : "Application/json",
             Auth : " Token js"
        }

    })

    .then((res) =>{
        return res.json()
    })

    .then((data) =>{

        newComment.id = data.name
        createSingleCard(newComment)
        commentForm.reset()

        snackbar(`The New Comment With Id ${data.name} Is Added Successfull`,'success')

    })

    .catch((err)=>{
        snackbar(err,'error')
    })

    .finally(()=>{
        spinner.classList.add('d-none')
    })

}


function createSingleCard(res){

    let div =document.createElement('div')
    div.className = `col-md-6 my-4`
    div.id = res.id

    div.innerHTML =`<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${res.email}"><h2>${res.email}</h2></div>
					
                        <div class="card-body">
                            <h3>Name : ${res.name} </h3>
                            <strong>PostID : ${res.postId}</strong>
                            <p class="font-italic">${res.body}</p>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button class="badge-pill btn btn-sm btn-success" onclick="onEdit('${res.id}')">Edit</button>
                            <button class="badge-pill btn btn-sm btn-danger" onclick="onRemove('${res.id}')">Remove</button>
                        </div>
					</div>`

    const commentContainer = document.getElementById('commentContainer')

    commentContainer.prepend(div)
    tooltip()
}


function onEdit(id){

    spinner.classList.remove('d-none')
    let editId = id;
    localStorage.setItem('EditId',editId)
    let editurl = `${Base_url}/comments/${editId}.json`

    fetch(editurl,{
         method : 'GET',
         body :null,
         headers : {
            "Content-Type" : "Application/json",
            Auth : "Token/js"
        }
    })

    .then((res)=>{
        return res.json()
    })

    .then((data)=>{
        fetchdata(data)
    })

    .catch((err)=>{
        snackbar(err,'error')
    })

    .finally(()=>{
        spinner.classList.add('d-none')
    })

}


function fetchdata(res){
    name.value= res.name
    email.value= res.email
    body.value= res.body
    postId.value= res.postId

    addcomment.classList.add('d-none')
    updatecomment.classList.remove('d-none')

    commentForm.scrollIntoView({
        behavior :'smooth',
        block : 'start'
    })

 }

function onupdathandl(){
    spinner.classList.remove('d-none')

    let updateId = localStorage.getItem('EditId')

    let updateUrl = `${Base_url}/comments/${updateId}.json`

    let updateObj ={
        name : name.value,
        email : email.value,
        body :body.value,
        postId : postId.value,
        id  :updateId
    }
    
    fetch(updateUrl,{
        method : 'PUT',
        body :JSON.stringify(updateObj),
        headers :{
            "Content-Type" : "Application/Json",
            Auth : "TOKEN JS"
        }
    })

    .then((res)=>{
        return res.json()
    })

    .then((data) =>{
        updateONUI({...data,id:updateId})
    })

    .catch((err) =>{
        snackbar(err,'error')
    })
    
    .finally(()=>{
        spinner.classList.add('d-none')
    })

}

function updateONUI(res){
    let div = document.getElementById(res.id)

    div.innerHTML = `<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${res.email}"><h2>${res.email}</h2></div>
				
                        <div class="card-body">
                            <h3>Name : ${res.name} </h3>
                            <strong>PostID : ${res.postId}</strong>
                            <p class="font-italic">${res.body}</p>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button class="badge-pill btn btn-sm btn-success" onclick="onEdit('${res.id}')">Edit</button>
                            <button class="badge-pill btn btn-sm btn-danger" onclick="onRemove('${res.id}')">Remove</button>
                        </div>
					</div> `

    addcomment.classList.remove('d-none')
    updatecomment.classList.add('d-none')

    commentForm.reset()

    tooltip()

    div.scrollIntoView({
        behavior :'smooth',
        block : 'center'
    })
    div.classList.add('highlight')
    
    setTimeout(() => {
        div.classList.remove('highlight')
    }, 4000);
}

function onRemove(id){
    let removeId = id

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    })

    .then((result) => {
        if (result.isConfirmed){
            spinner.classList.remove('d-none')
            let removeUrl = `${Base_url}/comments/${removeId}.json`

            fetch(removeUrl,{
                method : 'DELETE',
                body : null,
                headers :{
                    "Content-Type" : "Application/json",
                    Auth : "Token js"
                }
            })
            .then((res) =>{
                return res.json()
            })
            .then((data) =>{
                removeFormUI(removeId)
            })
            .catch((err)=>{
                snackbar(err,'error')
            })
            .finally(()=>{
                spinner.classList.add('d-none')
            })
        }
    })


}

function removeFormUI(id){
    document.getElementById(id).remove()

    snackbar(`The Comment With Id ${id} Is Removed Successfully!!`,'success')

    commentForm.scrollIntoView({
        behavior : 'smooth',
        block : 'start'
    })
}

commentForm.addEventListener("submit" , onsubmithandl)
updatecomment.addEventListener("click" ,onupdathandl)