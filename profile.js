updateNameBtn.addEventListener('click', ()=> {
    const name = prompt('enter a new name: ');
    if (name){
        profileName.textContent= name;
    }
});

updateRoleBtn.addEventListener('click', ()=>{
    const role = prompt('enter a new role: ');
    if (role){
        profileRole.textContent= role;
    }
});

toggleStatusBtn.addEventListener('click', ()=>{
    profileCard.classList.toggle('active-status');
});


const changeImageBtn = document.getElementById('changeImageBtn');
changeImageBtn.addEventListener('click',()=>{
    const newImage = prompt('upload image link');
    if (newImage){
        profileImage.src = newImage;
    }
});
