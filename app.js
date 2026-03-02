
function show(id){
document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'))
document.getElementById(id).classList.add('active')
}

document.getElementById('tapSee').onclick=()=>show('screen-hold')
document.getElementById('sendBack').onclick=()=>show('screen-guess')
document.getElementById('openDaily').onclick=()=>show('screen-daily')

document.querySelectorAll('.back').forEach(b=>{
b.onclick=()=>show(b.dataset.back)
})

let hold=document.getElementById('holdButton')
let timer

hold.onmousedown=()=>{
timer=setTimeout(()=>show('screen-result'),800)
}

hold.onmouseup=()=>clearTimeout(timer)
