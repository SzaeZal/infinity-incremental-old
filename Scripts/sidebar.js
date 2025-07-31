window.addEventListener("load", () => {
  let isSidebarOpen=true;
  let sidebar=document.getElementById("sidebar")
  let closeOpenButton=document.getElementById("close-open")
  let options=document.getElementById("options")
  let optionsSubMenu=document.getElementById("optionsSubMenu")
  let information=document.getElementById("information")
  let informationSubMenu=document.getElementById("informationSubMenu")
  document.getElementById("close-open").addEventListener("click", ()=>{
    if(isSidebarOpen){
      sidebar.classList.remove("openSidebar")
      sidebar.classList.add("closeSidebar")
      closeOpenButton.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="50px" fill="#e3e3e3"><path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/></svg>'
    }
    else{
      sidebar.classList.remove("closeSidebar")
      sidebar.classList.add("openSidebar")
      closeOpenButton.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="50px" fill="#e3e3e3"><path d="M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z"/></svg>'
    }
    isSidebarOpen=!isSidebarOpen
  })
  options.addEventListener("mouseover", ()=>{
    optionsSubMenu.classList.remove("hidden")
  })
  options.addEventListener("mouseleave", ()=>{
    optionsSubMenu.classList.add("hidden")
  })
  information.addEventListener("mouseover", ()=>{
    informationSubMenu.classList.remove("hidden")
  })
  information.addEventListener("mouseleave", ()=>{
    informationSubMenu.classList.add("hidden")
  })
});
