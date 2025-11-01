document.querySelector('.menu').addEventListener('click',(e)=>{
    e.stopPropagation()
    //document.querySelector('.menuIcone')
    document.querySelector('.Menue').classList.toggle('mobileMenu')
    document.querySelector('body').classList.remove('mobileMenu')
    
})

document.querySelector('body').addEventListener('click',(e)=>{
    document.querySelector('.Menue').classList.remove('mobileMenu')    
})