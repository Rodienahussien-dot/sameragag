const scenes = document.querySelectorAll('.scene');

function showScene(id) {

scenes.forEach(scene => {

    scene.classList.remove('active');

});

const selected = document.getElementById(id);

if (selected) {

    selected.classList.add('active');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

}
}

document.querySelectorAll('[data-next]').forEach(button => {

button.addEventListener('click', function() {

    showScene(this.dataset.next);

});
});

document.getElementById('replay').addEventListener('click', function() {

showScene('cover');
});