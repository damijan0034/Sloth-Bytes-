const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add('show')
        } else{
            entry.target.classList.remove('show')
        }
    })
}, {
    // threshold: 0.2
})

const AllBoxes = document.querySelectorAll('.box-1')
const Text = document.querySelectorAll('.title')
// const texts = document.querySelectorAll('.texts')
AllBoxes.forEach(el=> observer.observe(el))
 Text.forEach(el=> observer.observe(el))
//  texts.forEach(el=> observer.observe(el))