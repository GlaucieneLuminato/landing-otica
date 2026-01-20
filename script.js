const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const sidebar = document.getElementById ('sidebar');
const overlay = document.getElementById ('overlay');

openMenu.addEventListener('click', () => {
    sidebar.classList.remove('-translate-x-full')
    overlay.classList.remove('hidden')
})

closeMenu.addEventListener('click', closeSidebar)
overlay.addEventListener('click', closeSidebar)

function closeSidebar () {
    sidebar.classList.add('-translate-x-full')
    overlay.classList.add('hidden')
}