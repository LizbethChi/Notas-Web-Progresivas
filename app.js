

function guardarNota(){
    const texto = document.getElementById('nota').value;
    localStorage.setItem('nota', texto);
    alert('¡Nota Guardada!');
}

document.addEventListener('DOMContentLoaded', ()=>{
    const texto = localStorage.getItem('nota');
    if(texto){
        document.getElementById('nota').value = texto;
    }
});


if ('serviceWorker' in navigator){
    navigator.serviceWorker.register('service-worker.js')
    .then(()=>console.log('Service Worker registrado :3'))
    .catch(error =>console.error('Fallo en el registro', error));
}