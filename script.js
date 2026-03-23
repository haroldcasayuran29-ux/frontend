
const content = document.querySelector("#content");
const submit = document.querySelector("#add");
const update = document.querySelector("#upt");
const recordCount = document.querySelector("#recordCount");

//POST API
submit.addEventListener("click", () => {
    let full_name = document.querySelector("#full_name").value;
    let jersey_number = document.querySelector("#jersey_number").value;
    let position = document.querySelector("#position").value;
    let team_name = document.querySelector("#team_name").value;
    let height_average = document.querySelector("#height_average").value;
    let formData = { full_name, jersey_number, position, team_name, height_average };

    fetch("https://semi-lhqk.onrender.com//api/users", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
            "Content-Type": "application/json",
        },
    }).catch((error) => {
        console.log(error);
    });
    alert("User Added Successfully");
    location.reload();
});

window.addEventListener("load", () => {
    getUsers()
});

function getUsers(){
    let html=""
    //FETCH API
    fetch('https://semi-lhqk.onrender.com/api/users',{mode:'cors'})
    .then(response=>{
        console.log(response);
        return response.json();
    })
    .then(data=>{
        console.log(data);
        recordCount.textContent = `${data.length} Records`;
        
        data.forEach(element=>{
            html+=`
            <tr>
                <td class="ps-4 fw-bold text-primary">${element.id}</td>
                <td>
                    <div class="d-flex align-items-center">
                        <div class="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                            <i class="bi bi-person text-primary"></i>
                        </div>
                        <div>
                            <div class="fw-semibold">${element.full_name}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <a href="mailto:${element.jersey_number}" class="text-decoration-none text-dark">
                        <i class="bi bi-envelope me-1 text-muted"></i>${element.jersey_number}
                    </a>
                </td>
                <td>
                    <span class="badge ${element.position === 'Forward' ? 'bg-info' : element.position === 'Guard' ? 'bg-danger' : 'bg-secondary'} bg-opacity-75">
                        ${element.position}
                    </span>
                </td> 
                <td>
                    <span class="front_monospace text-muted small" title="Registered from this IP">
                    <I CLASS="bi bi-globe me-1"></I>${element.team_name || 'N/A'}
                </span>
                </td>
                <td>
                    <span class="front_monospace text-muted small" title="Registered from this IP">
                    <I CLASS="bi bi-globe me-1"></I>${element.height_average || 'N/A'}
                </span>
                </td>

                <td class="text-center">
                    <button class="btn btn-sm btn-outline-warning me-2" onclick="searchMember(${element.id})" title="Edit">
                        <i class="bi bi-pencil-square"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteMember(${element.id})" title="Delete">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>`
        })
        content.innerHTML=html;
    })
    .catch(error=>{
        console.log(error);
        recordCount.textContent = "0 Records";
        content.innerHTML = `
            <tr>
                <td colspan="5" class="text-center py-4 text-muted">
                    <i class="bi bi-exclamation-circle display-6 d-block mb-2"></i>
                    No records found or server not running
                </td>
            </tr>`;
    })
}

function deleteMember(id){
    if(confirm("Are you sure you want to delete this user?")){
        fetch('https://semi-lhqk.onrender.com/api/users',{
            method: 'DELETE',
            body: JSON.stringify({id}),
            headers:{
                "Content-Type":"application/json"
            },
        }).then(response=>response.text())
        .then(response=>console.log(response))
        .catch(error=>{
            console.log(error);
        })
        alert("User Deleted Successfully");
        location.reload();
    } 
}

function searchMember(id){
   fetch(`https://semi-lhqk.onrender.com/api/users/${id}`)
  .then(response=> response.json())
  .then(data=>{
    document.querySelector('#full_name').value=data[0].full_name;
    document.querySelector('#jersey_number').value=data[0].jersey_number;
    document.querySelector('#position').value=data[0].position;
    document.querySelector('#team_name').value=data[0].team_name;
    document.querySelector('#height_average').value=data[0].height_average;
    document.querySelector('#ID').value=data[0].id;
    
    // Scroll to form
    document.querySelector('#full_name').scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.querySelector('#full_name').focus();
  }).catch(error=>{
    console.log(error)
  })
}

update.addEventListener(`click`,()=>{
  let full_name = document.querySelector("#full_name").value;
  let jersey_number = document.querySelector("#jersey_number").value;
  let position = document.querySelector("#position").value;
  let team_name = document.querySelector("#team_name").value;
  let height_average = document.querySelector("#height_average").value;
  let ip_address = document.querySelector("#ip_address").value;
  let ID = document.querySelector("#ID").value;
  let formData = {full_name, jersey_number, position, team_name, height_average, id:ID};

  if(confirm("Are you sure you want to update this user?")){
      fetch(`https://semi-lhqk.onrender.com/api/users`,{
        method: 'PUT',
        body: JSON.stringify(formData),
        headers:{
          "Content-Type":"application/json"
        },
      }).catch((error)=>{
        console.log(error);
      })
      alert("User Updated Successfully");
      location.reload();
  } 
})