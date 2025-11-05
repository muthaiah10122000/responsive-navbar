const menu = document.querySelector('.dashboard')
const menulist = document.querySelector('#navlist')

menu.addEventListener('click', ()=>{

    menulist.classList.toggle('showmenu')
})