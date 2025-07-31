window.addEventListener("load", () => {
  let mainMenuIndex=0;
  let subMenuIndex=[0, 0];
  let subMenuLimits=[1, 1];
  let menuCallbacks=["GoToOptions()", "GoToInformation()"];
  let view=document.getElementById("view");
  document.getElementById("options").addEventListener("click", ()=>{
    GoToOptions();
  })
  document.getElementById("GeneralOptionsMenuItem").addEventListener("click", ()=>{
    subMenuIndex[0]=0;
    GoToUIOptions();
  })
  document.getElementById("SaveOptionsMenuItem").addEventListener("click", ()=>{
    subMenuIndex[0]=1;
    GoToSaveOptions();
  })
  document.getElementById("information").addEventListener("click", ()=>{
    GoToInformation()
  })
  document.getElementById("NormalInformationMenuItem").addEventListener("click", ()=>{
    subMenuIndex[1]=0;
    GoToNormalInformation();
  })
  document.getElementById("ChangelogMenuItem").addEventListener("click", ()=>{
    subMenuIndex[1]=1;
    GoToChangelog();
  })
  window.addEventListener("keydown", (e)=>{
    if(e.key === "s" || e.key === "ArrowDown"){
        mainMenuIndex++
        if(mainMenuIndex==subMenuIndex.length){
            mainMenuIndex=0;
        }
    }
    else if (e.key === "w" || e.key === "ArrowUp"){
        mainMenuIndex--
        if(mainMenuIndex==-1){
            mainMenuIndex=subMenuIndex.length-1;
        }
    }
    else if (e.key === "a" || e.key === "ArrowLeft"){
      subMenuIndex[mainMenuIndex]--
      if(subMenuIndex[mainMenuIndex]==-1){
        subMenuIndex[mainMenuIndex]=subMenuLimits[mainMenuIndex]
      }
    }
    else if (e.key === "d" || e.key === "ArrowRight"){
      subMenuIndex[mainMenuIndex]++
      if(subMenuIndex[mainMenuIndex]>subMenuLimits[mainMenuIndex]){
        subMenuIndex[mainMenuIndex]=0
      }
    }
    NavigateMainMenu()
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
            console.log("navigation broke");
            break;
    }
  }

  function GoToOptions(){
    switch(subMenuIndex[0]){
      case 0:
        GoToUIOptions();
        break;
      case 1:
        GoToSaveOptions();
        break;
      default:
        console.log("Options navigation broke")
    }
  }

  function GoToUIOptions(){
    view.innerHTML="UI options"
  }

  function GoToSaveOptions(){
    view.innerHTML="Save Options"
  }

  function GoToInformation(){
    switch(subMenuIndex[1]){
      case 0:
        GoToNormalInformation();
        break;
      case 1:
        GoToChangelog();
        break;
      default:
        console.log("Options navigation broke")
    }
  }

  function GoToNormalInformation(){
    view.innerHTML="information"
  }

  function GoToChangelog(){
    view.innerHTML="Changelog"
  }
});
