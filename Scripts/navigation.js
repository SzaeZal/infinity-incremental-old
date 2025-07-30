window.addEventListener("load", () => {
  let mainMenuIndex=0;
  let subMenuIndex=[0, 0];
  let menuCallbacks=["GoToOptions()", "GoToInformation()"]
  let view=document.getElementById("view");
  document.getElementById("options").addEventListener("click", ()=>{
    GoToOptions();
  })
  document.getElementById("information").addEventListener("click", ()=>{
    GoToInformation()
  })
  window.addEventListener("keydown", (e)=>{
    if(e.key === "s" || e.key === "ArrowDown"){
        mainMenuIndex++
        if(mainMenuIndex==subMenuIndex.length){
            mainMenuIndex=0;
        }
        NavigateMainMenu()
    }
    else if (e.key == "w" || e.key == "ArrowUp"){
        mainMenuIndex--
        if(mainMenuIndex==-1){
            mainMenuIndex=subMenuIndex.length-1;
        }
        NavigateMainMenu()
    }
    
  })

  function NavigateMainMenu(){
    switch(mainMenuIndex){
        case 0:
            GoToOptions();
            break;
        case 1:
            GoToInformation();
            break;
        default:
            console("navigation broke");
            break;
    }
  }

  function GoToOptions(){
    view.innerHTML=`<iframe src="Views/options.html" frameborder="0"></iframe>`
  }

  function GoToInformation(){
    view.innerHTML=`<iframe src="Views/information.html" frameborder="0"></iframe>`
  }
});
