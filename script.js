// Sidebar toggle for small screens
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
const sidebarClose = document.getElementById('sidebarClose');

if(menuBtn){
  menuBtn.addEventListener('click', ()=>{
    sidebar.classList.toggle('open');
  });
}
if(sidebarClose){
  sidebarClose.addEventListener('click', ()=>{
    sidebar.classList.remove('open');
  });
}

// Enhance active nav highlighting based on current path
const links = document.querySelectorAll('.nav-link');
links.forEach(link=>{
  try{
    const href = link.getAttribute('href');
    if(location.pathname.endsWith(href) || location.pathname === '/' + href){
      link.classList.add('active');
    }
  }catch(e){}
});

// Close sidebar when clicking outside on small screens
document.addEventListener('click', (e)=>{
  if(window.innerWidth <= 900){
    if(!sidebar.contains(e.target) && !menuBtn.contains(e.target)){
      sidebar.classList.remove('open');
    }
  }
});
