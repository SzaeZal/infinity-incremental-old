/*good luck reading through this (sorry)*/
window.addEventListener("load", () => {
  let player = {
    stats: {
      points: {
        current: 0,
        upgrades: {
          upgrade1Amount: 0,
          upgrade2Amount: 0
        }
      },
    },
    options: {
      ui: {},
      save: {},
    },
  };
  let playerStatsCalculated={
    points:{
      gain:{
        base: 1,
        baseAdd:0,
        baseMult:1,
        Add:0,
        Mult:1,
        Pow:1
      },
      upgrades:{
        upgrade1:{
          cost: 10,
          effectForPoints: {
            currentEffect: 1,
            effectBase: 2
          }
        },
        upgrade2:{
          cost: 100,
          effectForPoints: {
            currentEffect: 1,
            effectBase: 1
          }
        }
      }
    }
  };
  const Load=()=>{
    for(let i=1; i<=player.stats.points.upgrades.upgrade1Amount;i++){
      UpgradePointUpgrade1(i)
    }
    CalculatePlayerPointGainBoosts();
  }
  const CalculatePlayerPointGainBoosts = ()=>{
    playerStatsCalculated.points.gain.Mult=playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect
                                           *playerStatsCalculated.points.upgrades.upgrade2.effectForPoints.currentEffect
                                           *10;//temp
  }
  let purchaseableUpgrades=[];
  let currenyDisplay=document.getElementById("currencyView");;
  //#region sidebar
  let isSidebarOpen=true;
  let sidebar=document.getElementById("sidebar")
  let closeOpenButton=document.getElementById("close-open")
  let options=document.getElementById("options")
  let optionsSubMenu=document.getElementById("optionsSubMenu")
  let information=document.getElementById("information")
  let informationSubMenu=document.getElementById("informationSubMenu")
  let points=document.getElementById("points")
  let pointsSubMenu=document.getElementById("pointsSubMenu")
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
  points.addEventListener("mouseover", ()=>{
    pointsSubMenu.classList.remove("hidden")
  })
  points.addEventListener("mouseleave", ()=>{
    pointsSubMenu.classList.add("hidden")
  })
  //#endregion
  //#region Nagigation
  let mainMenuIndex = -1;
  let subMenuIndex = [0, 0, 0];
  let subMenuLimits = [1, 1, 0];
  let view = document.getElementById("view");
  options.addEventListener("click", () => {
    mainMenuIndex=0;
    GoToOptions();
  });
  document
    .getElementById("GeneralOptionsMenuItem")
    .addEventListener("click", () => {
      subMenuIndex[0] = 0;
      GoToUIOptions();
    });
  document
    .getElementById("SaveOptionsMenuItem")
    .addEventListener("click", () => {
      subMenuIndex[0] = 1;
      GoToSaveOptions();
    });
  information.addEventListener("click", () => {
    GoToInformation();
  });
  document
    .getElementById("NormalInformationMenuItem")
    .addEventListener("click", () => {
      subMenuIndex[1] = 0;
      GoToNormalInformation();
    });
  document.getElementById("ChangelogMenuItem").addEventListener("click", () => {
    subMenuIndex[1] = 1;
    GoToChangelog();
  });
  points.addEventListener("click", ()=>{
    mainMenuIndex=2
    GoToPoints();
  })
  window.addEventListener("keydown", (e) => {
    if (e.key === "s" || e.key === "ArrowDown") {
      mainMenuIndex++;
      if (mainMenuIndex == subMenuIndex.length) {
        mainMenuIndex = 0;
      }
    } else if (e.key === "w" || e.key === "ArrowUp") {
      mainMenuIndex--;
      if (mainMenuIndex <= -1) {
        mainMenuIndex = subMenuIndex.length - 1;
      }
    } else if (e.key === "a" || e.key === "ArrowLeft") {
      subMenuIndex[mainMenuIndex]--;
      if (subMenuIndex[mainMenuIndex] <= -1) {
        subMenuIndex[mainMenuIndex] = subMenuLimits[mainMenuIndex];
      }
    } else if (e.key === "d" || e.key === "ArrowRight") {
      subMenuIndex[mainMenuIndex]++;
      if (subMenuIndex[mainMenuIndex] > subMenuLimits[mainMenuIndex]) {
        subMenuIndex[mainMenuIndex] = 0;
      }
    }
    NavigateMainMenu();
  });

  function NavigateMainMenu() {
    switch (mainMenuIndex) {
      case 0:
        GoToOptions();
        break;
      case 1:
        GoToInformation();
        break;
      case 2:
        GoToPoints();
        break;
      default:
        console.log("navigation broke");
        break;
    }
  }

  function GoToOptions() {
    switch (subMenuIndex[0]) {
      case 0:
        GoToUIOptions();
        break;
      case 1:
        GoToSaveOptions();
        break;
      default:
        console.log("Options navigation broke");
        break;
    }
  }

  function GoToUIOptions() {
    view.innerHTML = `
      <div class="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView">
              UI Options
          </div>
          <div class="subMenuItemInView" id="saveOptionsMenuItemInView">
              Save Options
          </div>
      </div>
    `;
    document
      .getElementById("saveOptionsMenuItemInView")
      .addEventListener("click", () => {
        subMenuIndex[0] = 1;
        GoToSaveOptions();
      });
  }

  function GoToSaveOptions() {
    view.innerHTML = `
      <div class="subMenuInView">
          <div class="subMenuItemInView" id="UIOptionsMenuItemInView">
              UI Options
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              Save Options
          </div>
      </div>
    `;
    document
      .getElementById("UIOptionsMenuItemInView")
      .addEventListener("click", () => {
        subMenuIndex[0] = 0;
        GoToUIOptions();
      });
  }

  function GoToInformation() {
    switch (subMenuIndex[1]) {
      case 0:
        GoToNormalInformation();
        break;
      case 1:
        GoToChangelog();
        break;
      default:
        console.log("Options navigation broke");
        break;
    }
  }

  function GoToNormalInformation() {
    view.innerHTML = `
      <div class="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              Information
          </div>
          <div class="subMenuItemInView" id="changelogMenuItemInView">
              Changelog
          </div>
      </div>
    `;
    document
      .getElementById("changelogMenuItemInView")
      .addEventListener("click", () => {
        subMenuIndex[1] = 1;
        GoToChangelog();
      });
  }

  function GoToChangelog() {
    view.innerHTML = `
      <div class="subMenuInView">
          <div class="subMenuItemInView" id="normalInformationMenuItemInView">
              Information
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              Changelog
          </div>
      </div>
    `;
    document
      .getElementById("normalInformationMenuItemInView")
      .addEventListener("click", () => {
        subMenuIndex[1] = 0;
        GoToNormalInformation();
      });
  }

  function GoToPoints(){
    view.innerHTML = `
      <div class="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView">
              Upgrades
          </div>
      </div>
      <div class="mainView">
        <div id="currencyView">
          ${FormatCurrency(player.stats.points.current)}
        </div>
        <div class="pointUpgrades">
            <div class="pointUpgrade" id="pointUpgrade1">                            
                <div class="upgradeText">
                    <div class="UpgradeTitle">
                        Upgrade 1 
                    </div>
                    <div class="upgradeDescription" >
                        Multiplies your point gain by 2
                    </div>
                    <div id="pointUpgrade1Effect">
                        Effect: x${FormatCurrency(playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect)} points
                    </div>
                    <div id="pointUpgrade1Cost">
                        Cost: ${FormatCurrency(playerStatsCalculated.points.upgrades.upgrade1.cost)} points
                    </div>
                </div>
                <div class="buyUpgrade">
                  <div class="buyUpgradeItem buyOne" id="upgrade1BuyOne">Buy 1</div>
                  <div class="buyUpgradeItem buyMax" id="upgrade1BuyMax">Buy Max</div>
                </div>
            </div>
            <div class="pointUpgrade" id="pointUpgrade2">                            
                <div class="upgradeText">
                    <div class="UpgradeTitle">
                        Upgrade 2
                    </div>
                    <div class="upgradeDescription" >
                        Multiplies your point gain by +x1
                    </div>
                    <div id="pointUpgrade2Effect">
                        Effect: x${FormatCurrency(playerStatsCalculated.points.upgrades.upgrade2.effectForPoints.currentEffect)} points
                    </div>
                    <div id="pointUpgrade2Cost">
                        Cost: ${FormatCurrency(playerStatsCalculated.points.upgrades.upgrade2.cost)} points
                    </div>
                </div>
                <div class="buyUpgrade">
                  <div class="buyUpgradeItem buyOne" id="upgrade2BuyOne">Buy 1</div>
                  <div class="buyUpgradeItem buyMax" id="upgrade2BuyMax">Buy Max</div>
                </div>
            </div>
        </div>
      </div>
    `;
    currenyDisplay=document.getElementById("currencyView");
    purchaseableUpgrades=[[document.getElementById("upgrade1BuyOne"), document.getElementById("upgrade1BuyMax")]]
    document.getElementById("upgrade1BuyOne").addEventListener("click", ()=>{
      if(player.stats.points.current>=playerStatsCalculated.points.upgrades.upgrade1.cost && player.stats.points.upgrades.upgrade1Amount<250){
        player.stats.points.current-=playerStatsCalculated.points.upgrades.upgrade1.cost;
        player.stats.points.upgrades.upgrade1Amount++;
        UpgradePointUpgrade1(player.stats.points.upgrades.upgrade1Amount);
        CalculatePlayerPointGainBoosts();
        document.getElementById("pointUpgrade1Effect").innerHTML="Effect: x"+ FormatCurrency(playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect)+" points"
        document.getElementById("pointUpgrade1Cost").innerHTML="Cost: "+ FormatCurrency(playerStatsCalculated.points.upgrades.upgrade1.cost)+" points"
      }
   })

    document.getElementById("upgrade1BuyMax").addEventListener("click", ()=>{
      while(player.stats.points.current>=playerStatsCalculated.points.upgrades.upgrade1.cost && player.stats.points.upgrades.upgrade1Amount<250){
        player.stats.points.current-=playerStatsCalculated.points.upgrades.upgrade1.cost;
        player.stats.points.upgrades.upgrade1Amount++;
        UpgradePointUpgrade1(player.stats.points.upgrades.upgrade1Amount);
      }
      CalculatePlayerPointGainBoosts();
      document.getElementById("pointUpgrade1Effect").innerHTML="Effect: x"+ FormatCurrency(playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect)+" points"
      document.getElementById("pointUpgrade1Cost").innerHTML="Cost: "+ FormatCurrency(playerStatsCalculated.points.upgrades.upgrade1.cost)+" points"
    })

    document.getElementById("upgrade2BuyOne").addEventListener("click", ()=>{
      if(player.stats.points.current>=playerStatsCalculated.points.upgrades.upgrade2.cost && player.stats.points.upgrades.upgrade2Amount<250){
        player.stats.points.current-=playerStatsCalculated.points.upgrades.upgrade2.cost;
        player.stats.points.upgrades.upgrade2Amount++;
        UpgradePointUpgrade2(player.stats.points.upgrades.upgrade2Amount);
        CalculatePlayerPointGainBoosts();
        document.getElementById("pointUpgrade2Effect").innerHTML="Effect: x"+ FormatCurrency(playerStatsCalculated.points.upgrades.upgrade2.effectForPoints.currentEffect)+" points"
        document.getElementById("pointUpgrade2Cost").innerHTML="Cost: "+ FormatCurrency(playerStatsCalculated.points.upgrades.upgrade2.cost)+" points"
      }
   })

    document.getElementById("upgrade2BuyMax").addEventListener("click", ()=>{
      while(player.stats.points.current>=playerStatsCalculated.points.upgrades.upgrade2.cost && player.stats.points.upgrades.upgrade2Amount<250){
        player.stats.points.current-=playerStatsCalculated.points.upgrades.upgrade2.cost;
        player.stats.points.upgrades.upgrade2Amount++;
        UpgradePointUpgrade2(player.stats.points.upgrades.upgrade2Amount);
      }
      CalculatePlayerPointGainBoosts();
      document.getElementById("pointUpgrade2Effect").innerHTML="Effect: x"+ FormatCurrency(playerStatsCalculated.points.upgrades.upgrade2.effectForPoints.currentEffect)+" points"
      document.getElementById("pointUpgrade2Cost").innerHTML="Cost: "+ FormatCurrency(playerStatsCalculated.points.upgrades.upgrade2.cost)+" points"
    })
  }
  //#endregion
  let gain=setInterval(()=>{
    if(player.stats.points.current!=Infinity){
      player.stats.points.current+=Math.pow(
        (((playerStatsCalculated.points.gain.base+playerStatsCalculated.points.gain.baseAdd)*playerStatsCalculated.points.gain.baseMult)+playerStatsCalculated.points.gain.Add)*playerStatsCalculated.points.gain.Mult
      ,playerStatsCalculated.points.gain.Pow)/10;
      if(mainMenuIndex==2){
        currenyDisplay.innerHTML=
        `${FormatCurrency(player.stats.points.current)} points <br>
        You are gaining ${FormatCurrency(Math.pow(
        (((playerStatsCalculated.points.gain.base+playerStatsCalculated.points.gain.baseAdd)*playerStatsCalculated.points.gain.baseMult)+playerStatsCalculated.points.gain.Add)*playerStatsCalculated.points.gain.Mult
        ,playerStatsCalculated.points.gain.Pow))} points every second`;
      }
    }
  }, 100)

  const FormatCurrency =(currencyToFormat)=>{
    let result=Math.floor(currencyToFormat).toString();
    if(currencyToFormat > 1000000){
      result= Math.floor(Math.pow(10, Math.log10(currencyToFormat)-Math.floor(Math.log10(currencyToFormat)))*100)/100+"e"+Math.floor(Math.log10(currencyToFormat));
    }
    return result;
  }


  const UpgradePointUpgrade1= (currentAmount) =>{
    playerStatsCalculated.points.upgrades.upgrade1.cost*=3*Math.pow(2, Math.log2(currentAmount));
    playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect*=playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.effectBase;
  }

  const UpgradePointUpgrade2= (currentAmount) =>{
    playerStatsCalculated.points.upgrades.upgrade2.cost*=3*Math.pow(3, Math.log2(currentAmount));
    playerStatsCalculated.points.upgrades.upgrade2.effectForPoints.currentEffect+=playerStatsCalculated.points.upgrades.upgrade2.effectForPoints.effectBase;
  }

  Load();
});
