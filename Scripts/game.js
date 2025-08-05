/*good luck reading through this (sorry)*/
window.addEventListener("load", () => {
  let player = {
    stats: {
      points: {
        current: 0,
        upgrades: {
          upgrade1Amount: 0,
          upgrade2Amount: 0,
          upgrade3Amount: 0,
        },
      },
      prestigePoints: {
        unlocked: false,
        current: 0,
        upgrades: {},
      },
    },
    options: {
      ui: {
        subMenuPosition: "Top",
      },
      save: {},
    },
  };
  let playerStatsCalculated = {
    points: {
      gain: {
        base: 1,
        baseAdd: 0,
        baseMult: 1,
        Add: 0,
        Mult: 1,
        Pow: 1,
      },
      upgrades: {
        upgrade1: {
          cost: 5,
          effectForPoints: {
            currentEffect: 1,
            effectBase: 2,
          },
        },
        upgrade2: {
          cost: 10,
          effectForPoints: {
            currentEffect: 1,
            effectBase: 1,
          },
        },
        upgrade3: {
          cost: 1000,
          effectForPoints: {
            currentEffect: 0,
            effectBase: 0.01,
          },
        },
      },
    },
    prestigePoints: {
      gain: {
        base: 1,
        baseAdd: 0,
        baseMult: 1,
        Add: 0,
        Mult: 1,
        Pow: 1,
      },
      upgrades: {},
    },
  };
  const Load = () => {
    let playerJson = DecodePartialJwt();
    if (playerJson != null) {
      player = JSON.parse(playerJson);
      for (let i = 1; i <= player.stats.points.upgrades.upgrade3Amount; i++) {
        UpgradePointUpgrade3(i);
      }
      for (let i = 1; i <= player.stats.points.upgrades.upgrade1Amount; i++) {
        UpgradePointUpgrade1(i);
      }
      for (let i = 1; i <= player.stats.points.upgrades.upgrade2Amount; i++) {
        UpgradePointUpgrade2(i);
      }

      if (player.stats.prestigePoints.unlocked == true) {
        UnlockPrestigePoints();
      }

      CalculatePlayerPointGainBoosts();
    }
  };
  const CalculatePlayerPointGainBoosts = () => {
    playerStatsCalculated.points.gain.Mult =
      playerStatsCalculated.points.upgrades.upgrade1.effectForPoints
        .currentEffect *
      playerStatsCalculated.points.upgrades.upgrade2.effectForPoints
        .currentEffect;
  };
  let purchaseableUpgrades = [];
  let currenyDisplay = document.getElementById("currencyView");
  //#region sidebar
  let isSidebarOpen = true;
  let sidebar = document.getElementById("sidebar");
  let closeOpenButton = document.getElementById("close-open");
  let options = document.getElementById("options");
  let information = document.getElementById("information");
  let points = document.getElementById("points");
  document.getElementById("close-open").addEventListener("click", () => {
    if (isSidebarOpen) {
      sidebar.classList.remove("openSidebar");
      sidebar.classList.add("closeSidebar");
      closeOpenButton.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="50px" fill="#e3e3e3"><path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/></svg>';
    } else {
      sidebar.classList.remove("closeSidebar");
      sidebar.classList.add("openSidebar");
      closeOpenButton.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="50px" fill="#e3e3e3"><path d="M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z"/></svg>';
    }
    isSidebarOpen = !isSidebarOpen;
  });
  //#endregion
  //#region UI
  let mainMenuIndex = -1;
  let subMenuIndex = [0, 0, 0];
  let subMenuLimits = [1, 1, 0];
  let view = document.getElementById("view");
  options.addEventListener("click", () => {
    mainMenuIndex = 0;
    GoToOptions();
  });
  information.addEventListener("click", () => {
    GoToInformation();
  });
  points.addEventListener("click", () => {
    mainMenuIndex = 2;
    GoToPoints();
  });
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
      <div id="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView">
              UI Options
          </div>
          <div class="subMenuItemInView" id="saveOptionsMenuItemInView">
              Save Options
          </div>
      </div>
      <div class="mainView">
        <div class="settingsView">
          <div class="setting">
            <div class="settingTitle">
              Sub menu items position
            </div>
            <div class="settingOptions">
              <div class="option" id="subMenuPositionTop">
                Top
              </div>
              <div class="option" id="subMenuPositionBottom">
                Bottom
              </div>
              <div class="option" id="subMenuPositionHidden">
                Hidden
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Bottom") {
      document.getElementById("subMenuInView").classList.add("fixed-bottom");
    } else if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    }

    if (player.options.ui.subMenuPosition != "Hidden") {
      document
        .getElementById("saveOptionsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[0] = 1;
          GoToSaveOptions();
        });
    }
    let subMenuPositionTop = document.getElementById("subMenuPositionTop");
    let subMenuPositionBottom = document.getElementById(
      "subMenuPositionBottom"
    );
    let subMenuPositionHidden = document.getElementById(
      "subMenuPositionHidden"
    );

    if (player.options.ui.subMenuPosition == "Top") {
      subMenuPositionTop.classList.add("selectedOption");
    } else if (player.options.ui.subMenuPosition == "Bottom") {
      subMenuPositionBottom.classList.add("selectedOption");
    } else {
      subMenuPositionHidden.classList.add("selectedOption");
    }

    subMenuPositionTop.addEventListener("click", () => {
      player.options.ui.subMenuPosition = "Top";
      GoToUIOptions();
    });
    subMenuPositionBottom.addEventListener("click", () => {
      player.options.ui.subMenuPosition = "Bottom";
      GoToUIOptions();
    });
    subMenuPositionHidden.addEventListener("click", () => {
      player.options.ui.subMenuPosition = "Hidden";
      GoToUIOptions();
    });
  }

  function GoToSaveOptions() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView" id="UIOptionsMenuItemInView">
              UI Options
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              Save Options
          </div>
      </div>
      <div class="mainView">
        Save options
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Bottom") {
      document.getElementById("subMenuInView").classList.add("fixed-bottom");
    } else if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    }

    if (player.options.ui.subMenuPosition != "Hidden") {
      document
        .getElementById("UIOptionsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[0] = 0;
          GoToUIOptions();
        });
    }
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
      <div id="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              Information
          </div>
          <div class="subMenuItemInView" id="changelogMenuItemInView">
              Changelog
          </div>
      </div>
      <div class="mainView">
        Normal Information
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Bottom") {
      document.getElementById("subMenuInView").classList.add("fixed-bottom");
    } else if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    }

    if (player.options.ui.subMenuPosition != "Hidden") {
      document
        .getElementById("changelogMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[1] = 1;
          GoToChangelog();
        });
    }
  }

  function GoToChangelog() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView" id="normalInformationMenuItemInView">
              Information
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              Changelog
          </div>
      </div>
      <div class="mainView">
        Changelog
      </div>
    `;

    if (player.options.ui.subMenuPosition != "Hidden") {
      document
        .getElementById("normalInformationMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[1] = 0;
          GoToNormalInformation();
        });
    }
  }

  function GoToPoints() {
    view.innerHTML = `
      <div id="subMenuInView">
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
                <div id="pointUpgrade1Limit">
                  ${player.stats.points.upgrades.upgrade1Amount} / 250
                </div>                         
                <div class="upgradeText">
                    <div class="UpgradeTitle">
                        Upgrade 1 
                    </div>
                    <div class="upgradeDescription" >
                        Multiplies your point gain by 2
                    </div>
                    <div id="pointUpgrade1Effect">
                        Effect: x${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade1
                            .effectForPoints.currentEffect
                        )} points
                    </div>
                    <div id="pointUpgrade1Cost">
                        Cost: ${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade1.cost
                        )} points
                    </div>
                </div>
                <div class="buyUpgrade">
                  <div class="buyUpgradeItem buyOne" id="upgrade1BuyOne">Buy 1</div>
                  <div class="buyUpgradeItem buyMax" id="upgrade1BuyMax">Buy Max</div>
                </div>
            </div>
            <div class="pointUpgrade" id="pointUpgrade2">                            
                <div id="pointUpgrade2Limit">
                  ${player.stats.points.upgrades.upgrade2Amount} / 250
                </div>
                <div class="upgradeText">
                    <div class="UpgradeTitle">
                        Upgrade 2
                    </div>
                    <div class="upgradeDescription" >
                        Multiplies your point gain by +x1
                    </div>
                    <div id="pointUpgrade2Effect">
                        Effect: x${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade2
                            .effectForPoints.currentEffect
                        )} points
                    </div>
                    <div id="pointUpgrade2Cost">
                        Cost: ${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade2.cost
                        )} points
                    </div>
                </div>
                <div class="buyUpgrade">
                  <div class="buyUpgradeItem buyOne" id="upgrade2BuyOne">Buy 1</div>
                  <div class="buyUpgradeItem buyMax" id="upgrade2BuyMax">Buy Max</div>
                </div>
            </div>
            <div class="pointUpgrade" id="pointUpgrade3">                            
                <div id="pointUpgrade3Limit">
                  ${player.stats.points.upgrades.upgrade3Amount} / 50
                </div>
                <div class="upgradeText">
                    <div class="UpgradeTitle">
                        Upgrade 3
                    </div>
                    <div class="upgradeDescription" >
                        Add +0.01 to Upgrade 1 base
                    </div>
                    <div id="pointUpgrade3Effect">
                        Effect: +${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade3
                            .effectForPoints.currentEffect
                        )} to Upgrade 1 base
                    </div>
                    <div id="pointUpgrade3Cost">
                        Cost: ${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade3.cost
                        )} points
                    </div>
                </div>
                <div class="buyUpgrade">
                  <div class="buyUpgradeItem buyOne" id="upgrade3BuyOne">Buy 1</div>
                  <div class="buyUpgradeItem buyMax" id="upgrade3BuyMax">Buy Max</div>
                </div>
            </div>
        </div>
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Bottom") {
      document.getElementById("subMenuInView").classList.add("fixed-bottom");
    } else if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    }

    currenyDisplay = document.getElementById("currencyView");
    document.getElementById("upgrade1BuyOne").addEventListener("click", () => {
      if (
        player.stats.points.current >=
          playerStatsCalculated.points.upgrades.upgrade1.cost &&
        player.stats.points.upgrades.upgrade1Amount < 250
      ) {
        player.stats.points.current -=
          playerStatsCalculated.points.upgrades.upgrade1.cost;
        player.stats.points.upgrades.upgrade1Amount++;
        UpgradePointUpgrade1(player.stats.points.upgrades.upgrade1Amount);
        CalculatePlayerPointGainBoosts();
        UpdatePointUpgrade1Displays();
      }
    });

    document.getElementById("upgrade1BuyMax").addEventListener("click", () => {
      while (
        player.stats.points.current >=
          playerStatsCalculated.points.upgrades.upgrade1.cost &&
        player.stats.points.upgrades.upgrade1Amount < 250
      ) {
        player.stats.points.current -=
          playerStatsCalculated.points.upgrades.upgrade1.cost;
        player.stats.points.upgrades.upgrade1Amount++;
        UpgradePointUpgrade1(player.stats.points.upgrades.upgrade1Amount);
      }
      CalculatePlayerPointGainBoosts();
      UpdatePointUpgrade1Displays();
    });

    document.getElementById("upgrade2BuyOne").addEventListener("click", () => {
      if (
        player.stats.points.current >=
          playerStatsCalculated.points.upgrades.upgrade2.cost &&
        player.stats.points.upgrades.upgrade2Amount < 250
      ) {
        player.stats.points.current -=
          playerStatsCalculated.points.upgrades.upgrade2.cost;
        player.stats.points.upgrades.upgrade2Amount++;
        UpgradePointUpgrade2(player.stats.points.upgrades.upgrade2Amount);
        CalculatePlayerPointGainBoosts();
        UpdatePointUpgrade2Displays();
      }
    });

    document.getElementById("upgrade2BuyMax").addEventListener("click", () => {
      while (
        player.stats.points.current >=
          playerStatsCalculated.points.upgrades.upgrade2.cost &&
        player.stats.points.upgrades.upgrade2Amount < 250
      ) {
        player.stats.points.current -=
          playerStatsCalculated.points.upgrades.upgrade2.cost;
        player.stats.points.upgrades.upgrade2Amount++;
        UpgradePointUpgrade2(player.stats.points.upgrades.upgrade2Amount);
      }
      CalculatePlayerPointGainBoosts();
      UpdatePointUpgrade2Displays();
    });

    document.getElementById("upgrade3BuyOne").addEventListener("click", () => {
      if (
        player.stats.points.current >=
          playerStatsCalculated.points.upgrades.upgrade3.cost &&
        player.stats.points.upgrades.upgrade2Amount < 50
      ) {
        player.stats.points.current -=
          playerStatsCalculated.points.upgrades.upgrade3.cost;
        player.stats.points.upgrades.upgrade3Amount++;
        UpgradePointUpgrade3(player.stats.points.upgrades.upgrade3Amount);
        CalculatePlayerPointGainBoosts();
        UpdatePointUpgrade3Displays();
      }
    });

    document.getElementById("upgrade3BuyMax").addEventListener("click", () => {
      while (
        player.stats.points.current >=
          playerStatsCalculated.points.upgrades.upgrade3.cost &&
        player.stats.points.upgrades.upgrade2Amount < 50
      ) {
        player.stats.points.current -=
          playerStatsCalculated.points.upgrades.upgrade2.cost;
        player.stats.points.upgrades.upgrade3Amount++;
        UpgradePointUpgrade3(player.stats.points.upgrades.upgrade3Amount);
      }
      CalculatePlayerPointGainBoosts();
      UpdatePointUpgrade3Displays();
    });
  }
  //#endregion
  //#region gain
  let gain = setInterval(() => {
    if (player.stats.points.current != Infinity) {
      player.stats.points.current +=
        Math.pow(
          ((playerStatsCalculated.points.gain.base +
            playerStatsCalculated.points.gain.baseAdd) *
            playerStatsCalculated.points.gain.baseMult +
            playerStatsCalculated.points.gain.Add) *
            playerStatsCalculated.points.gain.Mult,
          playerStatsCalculated.points.gain.Pow
        ) / 40;
      if (mainMenuIndex == 2) {
        currenyDisplay.innerHTML = `${FormatCurrency(
          player.stats.points.current
        )} points <br>
        You are gaining ${FormatCurrency(
          Math.pow(
            ((playerStatsCalculated.points.gain.base +
              playerStatsCalculated.points.gain.baseAdd) *
              playerStatsCalculated.points.gain.baseMult +
              playerStatsCalculated.points.gain.Add) *
              playerStatsCalculated.points.gain.Mult,
            playerStatsCalculated.points.gain.Pow
          )
        )} points every second`;
      }
    }
    if (
      player.stats.prestigePoints.unlocked == false &&
      player.stats.points.current >= 5000
    ) {
      player.stats.prestigePoints.unlocked = true;
      UnlockPrestigePoints();
    }
  }, 25);

  const FormatCurrency = (currencyToFormat) => {
    let result = Math.floor(currencyToFormat).toString();
    if (currencyToFormat < 1) {
      result = (Math.floor(currencyToFormat * 100) / 100).toString();
    }
    if (currencyToFormat > 1000000) {
      result =
        Math.floor(
          Math.pow(
            10,
            Math.log10(currencyToFormat) -
              Math.floor(Math.log10(currencyToFormat))
          ) * 100
        ) /
          100 +
        "e" +
        Math.floor(Math.log10(currencyToFormat));
    }
    return result;
  };
  //#endregion
  //#region upgrades
  const UpgradePointUpgrade1 = (currentAmount) => {
    playerStatsCalculated.points.upgrades.upgrade1.cost *=
      3 * Math.pow(1.5, Math.log2(currentAmount));
    playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect *=
      playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.effectBase;
  };

  const UpgradePointUpgrade2 = (currentAmount) => {
    playerStatsCalculated.points.upgrades.upgrade2.cost *= Math.pow(
      1.1,
      Math.log2(currentAmount)
    );
    playerStatsCalculated.points.upgrades.upgrade2.effectForPoints.currentEffect +=
      playerStatsCalculated.points.upgrades.upgrade2.effectForPoints.effectBase;
  };

  const UpgradePointUpgrade3 = (currentAmount) => {
    playerStatsCalculated.points.upgrades.upgrade3.cost *= Math.pow(
      2,
      currentAmount
    );
    playerStatsCalculated.points.upgrades.upgrade3.effectForPoints.currentEffect +=
      playerStatsCalculated.points.upgrades.upgrade3.effectForPoints.effectBase;

    playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.effectBase =
      2 +
      playerStatsCalculated.points.upgrades.upgrade3.effectForPoints
        .currentEffect;

    playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect =
      Math.pow(
        playerStatsCalculated.points.upgrades.upgrade1.effectForPoints
          .effectBase,
        player.stats.points.upgrades.upgrade1Amount
      );
  };

  const UpdatePointUpgrade1Displays = () => {
    document.getElementById("pointUpgrade1Limit").innerHTML =
      player.stats.points.upgrades.upgrade1Amount + " / 250";
    document.getElementById("pointUpgrade1Effect").innerHTML =
      "Effect: x" +
      FormatCurrency(
        playerStatsCalculated.points.upgrades.upgrade1.effectForPoints
          .currentEffect
      ) +
      " points";
    document.getElementById("pointUpgrade1Cost").innerHTML =
      "Cost: " +
      FormatCurrency(playerStatsCalculated.points.upgrades.upgrade1.cost) +
      " points";
  };

  const UpdatePointUpgrade2Displays = () => {
    document.getElementById("pointUpgrade2Limit").innerHTML =
      player.stats.points.upgrades.upgrade2Amount + " / 250";

    document.getElementById("pointUpgrade2Effect").innerHTML =
      "Effect: x" +
      FormatCurrency(
        playerStatsCalculated.points.upgrades.upgrade2.effectForPoints
          .currentEffect
      ) +
      " points";
    document.getElementById("pointUpgrade2Cost").innerHTML =
      "Cost: " +
      FormatCurrency(playerStatsCalculated.points.upgrades.upgrade2.cost) +
      " points";
  };

  const UpdatePointUpgrade3Displays = () => {
    document.getElementById("pointUpgrade3Limit").innerHTML =
      player.stats.points.upgrades.upgrade3Amount + " / 50";

    document.getElementById("pointUpgrade3Effect").innerHTML =
      "Effect: +" +
      FormatCurrency(
        playerStatsCalculated.points.upgrades.upgrade3.effectForPoints
          .currentEffect
      ) +
      " to Upgrade 1 base";
    document.getElementById("pointUpgrade3Cost").innerHTML =
      "Cost: " +
      FormatCurrency(playerStatsCalculated.points.upgrades.upgrade3.cost) +
      " points";

    document.getElementById("pointUpgrade1Effect").innerHTML =
      "Effect: x" +
      FormatCurrency(
        playerStatsCalculated.points.upgrades.upgrade1.effectForPoints
          .currentEffect
      ) +
      " points";
  };

  const UnlockPrestigePoints = () => {
    document.getElementById("prestige").innerHTML = `
            <div class="layerMenuItemTitle">
                <p>Prestige</p>
            </div>`;
    document.getElementById("layerMenuItems").innerHTML += `
        <div class="menuItem" id="superPrestige">
            <div class="layerMenuItemTitle">
                <p>Req idk PP</p>
            </div>
        </div>`;

    document.getElementById("prestige").addEventListener("click", () => {
      view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView">
              Upgrades
          </div>
      </div>
      <div class="mainView">
        <div id="currencyView">
          ${FormatCurrency(player.stats.prestigePoints.current)}
        </div>
  
      </div>
      `;

      if (player.options.ui.subMenuPosition == "Bottom") {
        document.getElementById("subMenuInView").classList.add("fixed-bottom");
      } else if (player.options.ui.subMenuPosition == "Hidden") {
        document.getElementById("subMenuInView").classList.add("subMenuHidden");
      }
    });
  };
  //#region save

  const Save = () => {
    const playerParsedToJson = JSON.stringify(player);
    let jwt = CreatePartialJWT(playerParsedToJson);
    localStorage.setItem("infIncSave", jwt);
  };

  const CreatePartialJWT = (payloadInJson) => {
    let payloadInBase64 = btoa(payloadInJson);
    let signatureInBase64 = btoa(JSON.stringify("LeastObviousSignature"));

    let jwt = payloadInBase64 + "." + signatureInBase64;
    return jwt;
  };

  const DecodePartialJwt = () => {
    let jwt = localStorage.getItem("infIncSave");
    if (jwt != "") {
      let [payload, signature] = jwt.split(".");
      if (JSON.parse(atob(signature)) != "LeastObviousSignature") {
        alert("Ey man how about you don't alter the localstorage aight?");
        return null;
      }
      return atob(payload);
    }
    return null;
  };

  let SaveInterval = setInterval(Save, 5000);

  Load();
});
