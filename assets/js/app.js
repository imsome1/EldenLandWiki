// EldenLand Wiki client script
// - Loads partials (header, footer, sidebar) via fetch
// - Basic search forwarding
// - Sidebar toggle for mobile
// NOTE: Opening index.html directly from the filesystem may block fetch() in some browsers.
// Use a local server (e.g., VS Code Live Server) for local preview. On GitHub Pages it works fine.

(function(){
  const includeBlocks = document.querySelectorAll('[data-include]');
  includeBlocks.forEach(async block => {
    const src = block.getAttribute('data-include');
    try{
      const res = await fetch(src);
      const html = await res.text();
      block.innerHTML = html;
      if(src.includes('footer.html')){
        const y = block.querySelector('#year'); if(y) y.textContent = new Date().getFullYear();
      }
      // After header loads we can wire search + sidebar
      if(src.includes('header.html')){
        wireHeader();
      }
    }catch(e){
      block.innerHTML = '<div class="card" style="color:#e06c75">Không tải được: '+src+'</div>';
      console.warn('Include failed', src, e);
    }
  });

  function wireHeader(){
    const btn = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    if(btn && sidebar){
      btn.addEventListener('click', ()=>{
        sidebar.style.display = (sidebar.style.display === 'block') ? 'none' : 'block';
      });
    }
    const form = document.getElementById('searchForm');
    const input = document.getElementById('searchInput');
    if(form && input){
      form.addEventListener('submit', (e)=>{
        e.preventDefault();
        const q = encodeURIComponent(input.value.trim());
        const target = 'pages/search.html?q='+q;
        window.location.href = target;
      });
    }
  }
})();
