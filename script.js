var theme = localStorage.getItem('theme' || 'light')
var body = document.body
var h2 = document.querySelector('h2 i')

body.setAttribute('class', theme)
// text.innerHTML = theme

h2.addEventListener("click", function(){
    if(theme == 'light'){
        localStorage.setItem('theme', 'dark')
    }
    else{
        localStorage.setItem('theme', 'light')
    }
    location.reload()
})