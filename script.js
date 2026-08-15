const modal=document.querySelector('#welcome');setTimeout(()=>modal.classList.add('open'),600);const shut=()=>modal.classList.remove('open');document.querySelector('.close').onclick=shut;document.querySelector('.later').onclick=shut;modal.onclick=e=>{if(e.target===modal)shut()};

