/*good luck reading through this (sorry)*/
window.addEventListener("load", () => {
  let player = {
    stats: {
      infinityMilestones: {
        pointInfinity: false,
      },
      points: {
        current: 0,
        upgrades: {
          upgrade1Amount: 0,
          upgrade2Amount: 0,
          upgrade3Amount: 0,
          upgrade4Amount: 0,
        },
      },
      prestigePoints: {
        unlocked: false,
        current: 0.0,
        upgrades: {
          upgrade11: {
            bought: false,
          },
          upgrade12: {
            bought: false,
          },
          upgrade13: {
            bought: false,
          },
          upgrade14: {
            bought: false,
          },
          upgrade15: {
            bought: false,
          },
          upgrade21: {
            bought: false,
          },
          upgrade22: {
            bought: false,
          },
          upgrade23: {
            bought: false,
          },
          upgrade24: {
            bought: false,
          },
          upgrade25: {
            bought: false,
          },
        },
        milestones: {
          milestone1Unlocked: false,
          milestone2Unlocked: false,
          milestone3Unlocked: false,
          milestone4Unlocked: false,
          milestone5Unlocked: false,
          milestone6Unlocked: false,
        },
      },
      superPrestigePoints: {
        unlocked: false,
        current: 0.0,
        challenges: {
          challenge1: {
            completed: false,
            entered: false,
          },
          challenge2: {
            completed: false,
            entered: false,
          },
        },
        milestones: {
          milestone1Unlocked: false,
          milestone2Unlocked: false,
          milestone3Unlocked: false,
          milestone4Unlocked: false,
        },
      },
    },
    options: {
      ui: {
        subMenuPosition: "Top",
      },
      save: {
        autoSaveInterval: 5000,
      },
    },
  };

  let playerStatsCalculated = {
    infinities: {
      unique: 0,
      total: 0,
    },
    points: {
      gain: {
        base: 1,
        baseAdd: 0,
        baseMult: 1,
        Add: 0,
        Mult: 1,
        Pow: 1,
        ChallengeDivisor: 1,
        ChallengeRoot: 1,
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
          effectForPrestigePoints: {
            currentEffect: 1,
            effectBase: 1.5,
          },
        },
        upgrade4: {
          cost: 5000,
          effectForPoints: {
            currentEffect: 0,
            effectBase: 0.01,
          },
        },
      },
    },
    prestigePoints: {
      gain: {
        Mult: 1,
        Pow: 1,
        ChallengeDivisor: 1,
        ChallengeRoot: 1,
        passivePercent: 0,
      },
      effectForPoints: 1,
      upgrades: {
        upgrade11: {
          effectForPoints: 1,
        },
        upgrade12: {
          effectForPrestigePoints: 1,
        },
        upgrade13: {
          effectForPoints: 1,
        },
        upgrade14: {
          effectForPrestigePoints: 1,
        },
        upgrade15: {
          effectForPoints: 1,
        },
        upgrade21: {
          effectForPoints: 1,
        },
        upgrade22: {
          effectForPrestigePoints: 1,
        },
        upgrade23: {
          effectForSuperPrestigePoints: 1,
        },
        upgrade24: {
          effectForPoints: 1,
        },
        upgrade25: {
          effectForPrestigePoints: 1,
        },
      },
      milestones: {},
    },
    superPrestigePoints: {
      gain: {
        Mult: 1,
        Pow: 1,
        passivePercent: 0,
      },
      effectForPoints: 1,
      effectForPrestigePoints: 1,
      challenges: {},
      milestones: {},
    },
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
    if (jwt != null) {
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

  const Load = () => {
    let playerJson = DecodePartialJwt();
    if (playerJson != null) {
      let playerParsed = JSON.parse(playerJson);
      player = Object.assign({}, player, playerParsed);

      CheckForMissingData();

      for (let i = 1; i <= player.stats.points.upgrades.upgrade4Amount; i++) {
        UpgradePointUpgrade4(i);
      }
      playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect = 1;
      for (let i = 1; i <= player.stats.points.upgrades.upgrade1Amount; i++) {
        UpgradePointUpgrade1(i);
      }
      for (let i = 1; i <= player.stats.points.upgrades.upgrade2Amount; i++) {
        UpgradePointUpgrade2(i);
      }
      for (let i = 1; i <= player.stats.points.upgrades.upgrade3Amount; i++) {
        UpgradePointUpgrade3(i);
      }

      if (player.stats.prestigePoints.unlocked == true) {
        UnlockPrestigePoints();
      }

      if (player.stats.prestigePoints.upgrades.upgrade11.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade11.effectForPoints = 2.5;
      }
      if (player.stats.prestigePoints.upgrades.upgrade12.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade12.effectForPrestigePoints = 2;
      }
      if (player.stats.prestigePoints.upgrades.upgrade13.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade13.effectForPoints = 5;
      }
      if (player.stats.prestigePoints.upgrades.upgrade14.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade14.effectForPrestigePoints = 5;
      }
      if (player.stats.prestigePoints.upgrades.upgrade15.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade15.effectForPoints =
          Math.log10(10 + player.stats.points.current);
      }

      if (player.stats.prestigePoints.upgrades.upgrade21.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade21.effectForPoints = 25;
      }
      if (player.stats.prestigePoints.upgrades.upgrade22.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade22.effectForPrestigePoints = 10;
      }
      if (player.stats.prestigePoints.upgrades.upgrade23.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade23.effectForSuperPrestigePoints = 2;
      }
      if (player.stats.prestigePoints.upgrades.upgrade24.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade24.effectForPoints = 100;
      }
      if (player.stats.prestigePoints.upgrades.upgrade25.bought == true) {
        playerStatsCalculated.prestigePoints.upgrades.upgrade25.effectForPrestigePoints =
          Math.log10(10 + player.stats.prestigePoints.current);
      }
      CheckForPrestigeMilestones();
      CalculatePrestigePointBoost();

      if (player.stats.superPrestigePoints.unlocked == true) {
        UnlockSuperPrestige();
      }

      if (player.options.save.autoSaveInterval == null) {
        clearInterval(SaveInterval);
      } else {
        clearInterval(SaveInterval);
        SaveInterval = setInterval(Save, player.options.save.autoSaveInterval);
      }

      if (
        player.stats.superPrestigePoints.challenges.challenge1.entered == true
      ) {
        playerStatsCalculated.points.gain.ChallengeDivisor = 50;
        playerStatsCalculated.prestigePoints.gain.ChallengeDivisor = 10;
        challengeChecker = setInterval(
          CheckForSuperPrestigeChallenge1Completion,
          1000
        );
      } else if (
        player.stats.superPrestigePoints.challenges.challenge2.entered == true
      ) {
        playerStatsCalculated.points.gain.ChallengeRoot = 2;
        playerStatsCalculated.prestigePoints.gain.ChallengeRoot = 2;
        challengeChecker = setInterval(
          CheckForSuperPrestigeChallenge2Completion,
          1000
        );
      }

      CheckForSuperPrestigeMilestones();
      CalculateSuperPrestigePointBoost();

      CalculatePlayerPointGainBoosts();
      CalculatePlayerPrestigePointGainBoosts();
    }
  };

  const CheckForMissingData = () => {
    if (!("milestone6Unlocked" in player.stats.prestigePoints.milestones)) {
      player.stats.prestigePoints.milestones.milestone6Unlocked = false;
      player.stats.superPrestigePoints.milestones.milestone3Unlocked = false;
      player.stats.superPrestigePoints.milestones.milestone4Unlocked = false;
    }
  };

  const HardReset = () => {
    localStorage.removeItem("infIncSave");
    location.reload();
  };
  //I did not realise this was mispelled until this file was 2k lines long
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
  //#region dialog box
  const ShowDialogBox = (dialogText, dialogType, confirmMethod) => {
    document.getElementById("dialogBox").innerHTML = `
      <div class="dialogText">
        ${dialogText}
      </div>
      <div class="dialogOptions">
        <div class="option" id="dialogNo">
          Cancel
        </div>
        <div class="option" id="dialogYes">
          Confirm
        </div>
      </div>
    `;

    document.getElementById("dialogBox").classList.add(dialogType);
    document.getElementById("dialogBox").classList.remove("hidden");

    document.getElementById("dialogNo").addEventListener("click", () => {
      document.getElementById("dialogBox").innerHTML = ``;
      document.getElementById("dialogBox").classList.add("hidden");
    });

    document.getElementById("dialogYes").addEventListener("click", () => {
      confirmMethod();
    });
  };
  //#endregion
  //#region notifications
  let notifications = document.getElementById("notifications");
  let notificationId = 1;
  const RemoveNotification = (id) => {
    document.getElementById(id).classList.remove("shown");
    document.getElementById(id).classList.add("hidden");
  };

  const AddNotification = (type, text, notificationType) => {
    let notification = document.createElement("div");
    notification.id = "notificationId" + notificationId;
    notification.classList = "notification shown " + notificationType;
    notification.innerHTML += `
        <div class="notificationType">
            ${type}
        </div>
        <div class="notificationText">
            ${text}
        </div>
    `;
    notifications.appendChild(notification);

    setTimeout(RemoveNotification, 5000, "notificationId" + notificationId);
    notificationId++;
  };
  //#endregion
  //#region Navigation
  let mainMenuIndex = -1;
  let subMenuIndex = [0, 0, 0, 0];
  let subMenuLimits = [2, 2, 0, 0];
  let view = document.getElementById("view");

  options.addEventListener("click", () => {
    mainMenuIndex = 0;
    GoToSettings();
  });

  information.addEventListener("click", () => {
    mainMenuIndex = 1;
    GoToInformation();
  });

  document.getElementById("infinities").addEventListener("click", () => {
    mainMenuIndex = 2;
    GoToInfinities();
  });

  points.addEventListener("click", () => {
    mainMenuIndex = 3;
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
        GoToSettings();
        break;
      case 1:
        GoToInformation();
        break;
      case 2:
        GoToInfinities();
        break;
      case 3:
        GoToPoints();
        break;
      case 4:
        GoToPrestigePoints();
        break;
      case 5:
        GoToSuperPrestigePoints();
        break;
      default:
        break;
    }
  }
  //#region Settings
  function GoToSettings() {
    switch (subMenuIndex[0]) {
      case 0:
        GoToUISettings();
        break;
      case 1:
        GoToSaveSettings();
        break;
      case 2:
        GoToSaveBankSettings();
        break;
      default:
        console.log("Settings navigation broke");
        break;
    }
  }

  function GoToUISettings() {
    view.innerHTML = `
      <div id="subMenuInView">
        <div class="subMenuItemInView selectedSubMenuItemInView">
        ${player.options.ui.subMenuPosition != "Top" ? "" : "UI Settings"}
        </div>
        <div class="subMenuItemInView" id="saveOptionsMenuItemInView">
            ${player.options.ui.subMenuPosition != "Top" ? "" : "Save Settings"}
        </div>
        <div class="subMenuItemInView" id="saveBankOptionsMenuItemInView">
              ${
                player.options.ui.subMenuPosition == "Hidden" ? "" : "Save Bank"
              }
          </div>
      </div> 
      <div class="mainView">
        <div class="settingsView">
          <div class="setting">
            <div class="settingTitle">
              Sub menu items display
            </div>
            <div class="settingOptions">
              <div class="option" id="subMenuPositionTop">
                Shown
              </div>
              <div class="option" id="subMenuPositionHidden">
                Hidden
              </div>
            </div>
          </div>
        </div>
      </div>  
    `;

    if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    } else {
      document
        .getElementById("saveOptionsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[0] = 1;
          GoToSaveSettings();
        });
      document
        .getElementById("saveBankOptionsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[0] = 2;
          GoToSaveBankSettings();
        });
    }

    let subMenuPositionTop = document.getElementById("subMenuPositionTop");
    let subMenuPositionHidden = document.getElementById(
      "subMenuPositionHidden"
    );

    if (player.options.ui.subMenuPosition == "Top") {
      subMenuPositionTop.classList.add("selectedOption");
    } else {
      subMenuPositionHidden.classList.add("selectedOption");
    }

    subMenuPositionTop.addEventListener("click", () => {
      player.options.ui.subMenuPosition = "Top";
      GoToUISettings();
    });
    subMenuPositionHidden.addEventListener("click", () => {
      player.options.ui.subMenuPosition = "Hidden";
      GoToUISettings();
    });
  }

  function GoToSaveSettings() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView" id="UIOptionsMenuItemInView"> 
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "UI Settings"
              }
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "Save Settings"
              }
          </div>
          <div class="subMenuItemInView" id="saveBankOptionsMenuItemInView">
              ${
                player.options.ui.subMenuPosition == "Hidden" ? "" : "Save Bank"
              }
          </div>
      </div>
      <div class="mainView">
        <div class="settingsView">
          <div class="setting">
            <div class="settingOptions">
              <div class="option" id="save">
                Save
              </div>
              <div class="option" id="exportToClipBoard">
                Export save to clipboard
              </div>
              <div class="option" id="importSave">
                Import save from Text
              </div>
              <div class="option" id="hardReset">
                Hard Reset
              </div>
            </div>
          </div>
          <div class="setting">
            <div class="settingTitle">
              Auto Save Interval
            </div>
            <div class="settingOptions">
              <div class="option" id="autoSave2Seconds">
                2 seconds
              </div>
              <div class="option" id="autoSave5Seconds">
                5 seconds
              </div>
              <div class="option" id="autoSave15Seconds">
                15 seconds
              </div>
              <div class="option" id="autoSaveDisabled">
                Disabled
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    } else {
      document
        .getElementById("UIOptionsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[0] = 0;
          GoToUISettings();
        });
      document
        .getElementById("saveBankOptionsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[0] = 2;
          GoToSaveBankSettings();
        });
    }

    let autoSave2Seconds = document.getElementById("autoSave2Seconds");
    let autoSave5Seconds = document.getElementById("autoSave5Seconds");
    let autoSave15Seconds = document.getElementById("autoSave15Seconds");
    let autoSaveDisabled = document.getElementById("autoSaveDisabled");

    if (player.options.save.autoSaveInterval == 2000) {
      autoSave2Seconds.classList.add("selectedOption");
    } else if (player.options.save.autoSaveInterval == 5000) {
      autoSave5Seconds.classList.add("selectedOption");
    } else if (player.options.save.autoSaveInterval == 15000) {
      autoSave15Seconds.classList.add("selectedOption");
    } else {
      autoSaveDisabled.classList.add("selectedOption");
    }

    document.getElementById("save").addEventListener("click", () => {
      Save();
    });

    document
      .getElementById("exportToClipBoard")
      .addEventListener("click", () => {
        let save = localStorage.getItem("infIncSave");
        navigator.clipboard.writeText(save);
        AddNotification(
          "Successful",
          "Copied To Clipboard",
          "notificationSuccess"
        );
      });

    document.getElementById("hardReset").addEventListener("click", () => {
      ShowDialogBox(
        "Are you sure you want to reset your save file?",
        "dialogDanger",
        HardReset
      );
    });

    autoSave2Seconds.addEventListener("click", () => {
      clearInterval(SaveInterval);
      SaveInterval = setInterval(Save, 2000);
      player.options.save.autoSaveInterval = 2000;
      GoToSaveSettings();
    });
    autoSave5Seconds.addEventListener("click", () => {
      clearInterval(SaveInterval);
      SaveInterval = setInterval(Save, 5000);
      player.options.save.autoSaveInterval = 5000;
      GoToSaveSettings();
    });
    autoSave15Seconds.addEventListener("click", () => {
      clearInterval(SaveInterval);
      SaveInterval = setInterval(Save, 15000);
      player.options.save.autoSaveInterval = 15000;
      GoToSaveSettings();
    });
    autoSaveDisabled.addEventListener("click", () => {
      clearInterval(SaveInterval);
      player.options.save.autoSaveInterval = null;
      GoToSaveSettings();
    });
  }

  const GoToSaveBankSettings = () => {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView" id="UIOptionsMenuItemInView"> 
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "UI Settings"
              }
          </div>
          <div class="subMenuItemInView" id="saveOptionsMenuItemInView">
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "Save Settings"
              }
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              ${
                player.options.ui.subMenuPosition == "Hidden" ? "" : "Save Bank"
              }
          </div>
      </div>
      <div class="mainView">
        <div class="saveBank">
          <div class="setting">
              <p> Notes: </p>
              <ul>
                <li>Obviously contains spoilers for the game</li>
                <li>I highly recommend exporting your save file first</li>
              </ul>
          </div>
          <div class="chapters">
              <div class="chapterOption ch1Save" id="ch1Beginnings">
                Chapter 1: Beginnings
              </div>
              <div class="chapterOption" id="ch2LandOfButtons">
                Chapter 2: ???
              </div>
              <div class="chapterOption" id="ch3ReturnToPrestige">
                Chapter 3: ???
              </div>
              <div class="chapterOption" id="ch4Money">
                Chapter 4: ???
              </div>
          </div>
          <div id="chapterSaves">
          </div>
        </div>
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    } else {
      document
        .getElementById("UIOptionsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[0] = 0;
          GoToUISettings();
        });
      document
        .getElementById("saveOptionsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[0] = 1;
          GoToSaveSettings();
        });
    }

    document
      .getElementById("ch1Beginnings")
      .addEventListener("click", ShowChapter1Saves);

    ShowChapter1Saves();
  };
  //#endregion
  //#region save bank saves
  const ShowChapter1Saves = () => {
    document.getElementById("chapterSaves").innerHTML = `
      <div class="chapterSave ch1Save" id="ch1save1">
        First Super Prestige Reset
      </div>
      <div class="chapterSave ch1Save" id="ch1save2">
        SP challenge 2 complete
      </div>
    `;

    document.getElementById("ch1save1").addEventListener("click", () => {
      ShowDialogBox(
        "Are you sure you want to import 'First Super Prestige Reset' save?",
        "dialogInfo",
        ImportChapter1Save1
      );
    });
  };

  const ImportChapter1Save1 = () => {
    localStorage.setItem(
      "infIncSave",
      "eyJzdGF0cyI6eyJpbmZpbml0eU1pbGVzdG9uZXMiOnsicG9pbnRJbmZpbml0eSI6ZmFsc2V9LCJwb2ludHMiOnsiY3VycmVudCI6NDQ5MjQ5NDg2Ny40MTY4ODcsInVwZ3JhZGVzIjp7InVwZ3JhZGUxQW1vdW50IjowLCJ1cGdyYWRlMkFtb3VudCI6NjksInVwZ3JhZGUzQW1vdW50IjowLCJ1cGdyYWRlNEFtb3VudCI6MH19LCJwcmVzdGlnZVBvaW50cyI6eyJ1bmxvY2tlZCI6dHJ1ZSwiY3VycmVudCI6MTAxNDM3NzU3MTUsInVwZ3JhZGVzIjp7InVwZ3JhZGUxMSI6eyJib3VnaHQiOnRydWV9LCJ1cGdyYWRlMTIiOnsiYm91Z2h0Ijp0cnVlfSwidXBncmFkZTEzIjp7ImJvdWdodCI6dHJ1ZX0sInVwZ3JhZGUxNCI6eyJib3VnaHQiOnRydWV9LCJ1cGdyYWRlMTUiOnsiYm91Z2h0Ijp0cnVlfSwidXBncmFkZTIxIjp7ImJvdWdodCI6ZmFsc2V9LCJ1cGdyYWRlMjIiOnsiYm91Z2h0IjpmYWxzZX0sInVwZ3JhZGUyMyI6eyJib3VnaHQiOmZhbHNlfSwidXBncmFkZTI0Ijp7ImJvdWdodCI6ZmFsc2V9LCJ1cGdyYWRlMjUiOnsiYm91Z2h0IjpmYWxzZX19LCJtaWxlc3RvbmVzIjp7Im1pbGVzdG9uZTFVbmxvY2tlZCI6dHJ1ZSwibWlsZXN0b25lMlVubG9ja2VkIjp0cnVlLCJtaWxlc3RvbmUzVW5sb2NrZWQiOnRydWUsIm1pbGVzdG9uZTRVbmxvY2tlZCI6dHJ1ZSwibWlsZXN0b25lNVVubG9ja2VkIjp0cnVlfX0sInN1cGVyUHJlc3RpZ2VQb2ludHMiOnsidW5sb2NrZWQiOnRydWUsImN1cnJlbnQiOjAsImNoYWxsZW5nZXMiOnsiY2hhbGxlbmdlMSI6eyJjb21wbGV0ZWQiOmZhbHNlLCJlbnRlcmVkIjpmYWxzZX0sImNoYWxsZW5nZTIiOnsiY29tcGxldGVkIjpmYWxzZSwiZW50ZXJlZCI6ZmFsc2V9fSwibWlsZXN0b25lcyI6eyJtaWxlc3RvbmUxVW5sb2NrZWQiOmZhbHNlLCJtaWxlc3RvbmUyVW5sb2NrZWQiOmZhbHNlfX19LCJvcHRpb25zIjp7InVpIjp7InN1Yk1lbnVQb3NpdGlvbiI6IlRvcCJ9LCJzYXZlIjp7ImF1dG9TYXZlSW50ZXJ2YWwiOjUwMDB9fX0=.IkxlYXN0T2J2aW91c1NpZ25hdHVyZSI="
    );
    location.reload();
  };
  //#endregion
  //#region Information
  function GoToInformation() {
    switch (subMenuIndex[1]) {
      case 0:
        GoToNormalInformation();
        break;
      case 1:
        GoToChangelog();
        break;
      case 2:
        GoToInspirations();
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
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "Information"
              }
          </div>
          <div class="subMenuItemInView" id="changelogMenuItemInView">
              ${
                player.options.ui.subMenuPosition == "Hidden" ? "" : "Changelog"
              }
          </div>
          <div class="subMenuItemInView" id="inspirationsMenuItemInView">
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "Inspirations"
              }
          </div>
      </div>
      <div class="mainView">
        <div class="gameRelatedMainInfo">
          <div class="gameTitle">
            Infinity Incremental 
          </div>
          <div class="gameVersion">
            V0.1: Beginnings
          </div>
          <div class="gameAuthor">
            Made by SzaeZal
          </div>
        </div>
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    } else {
      document
        .getElementById("changelogMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[1] = 1;
          GoToChangelog();
        });
      document
        .getElementById("inspirationsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[1] = 2;
          GoToInspirations();
        });
    }
  }

  function GoToChangelog() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView" id="normalInformationMenuItemInView">
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "Information"
              }
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              ${
                player.options.ui.subMenuPosition == "Hidden" ? "" : "Changelog"
              }
          </div>
          <div class="subMenuItemInView" id="inspirationsMenuItemInView">
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "Inspirations"
              }
          </div>
      </div>
      <div class="mainView">
        <div class="changelog">
          <div class="changelogUpdate">
            <div class="changelogVersion">
              V0.1 - Beginnings
            </div>
            <div class="changelogChanges">
              <ul>
                <li>
                  So far wrote 3k lines of code
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    } else {
      document
        .getElementById("normalInformationMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[1] = 0;
          GoToNormalInformation();
        });
      document
        .getElementById("inspirationsMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[1] = 2;
          GoToInspirations();
        });
    }
  }

  function GoToInspirations() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView" id="normalInformationMenuItemInView">
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "Information"
              }
          </div>
          <div class="subMenuItemInView" id="changelogMenuItemInView">
              ${
                player.options.ui.subMenuPosition == "Hidden" ? "" : "Changelog"
              }
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "Inspirations"
              }
          </div>
      </div>
      <div class="mainView">
        <div class="gameInspirations">
          <div class="inspirationsText">
            Inspirations
          </div>
          <div class="inspiration">
            <div class="inspirationTitle">
              Antimatter Dimensions by Hevipelle & more
            </div>
            <div class="inspirationAvailabilitiesMultipleDevices">
              <div class="inspirationAvailabilities">
                <div class="inspirationAvailabilitiesDevice">
                  PC
                </div>
                <div class="inspirationLinks">
                  <a href="https://ivark.github.io/AntimatterDimensions" target="_blank">
                    <div class="inspirationAvailability">
                      Website
                    </div>
                  </a>
                  <a href="https://store.steampowered.com/app/1399720/Antimatter_Dimensions" target="_blank">
                    <div class="inspirationAvailability steam">
                      Steam
                    </div>
                  </a>
                  <a href="https://galaxy.click/play/24" target="_blank">
                    <div class="inspirationAvailability galaxy">
                      Galaxy
                    </div>
                  </a>
                </div>
              </div>
              <div class="inspirationAvailabilities">
                <div class="inspirationAvailabilitiesDevice">
                  Mobile
                </div>
                <div class="inspirationLinks">
                  <a href="https://play.google.com/store/apps/details?id=kajfosz.antimatterdimensions" target="_blank">
                    <div class="inspirationAvailability">
                      Google Play Store
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="inspiration">
            <div class="inspirationTitle">
              Celestial Incremental by Icecreamdude
            </div>
            <div class="inspirationAvailabilitiesMultipleDevices">
              <div class="inspirationAvailabilities">
                <div class="inspirationAvailabilitiesDevice">
                  PC
                </div>
                <div class="inspirationLinks">
                  <a href="https://icecreamdudes.github.io/celestial_incremental" target="_blank">
                    <div class="inspirationAvailability">
                      Website
                    </div>
                  </a>
                  <a href="https://galaxy.click/play/470" target="_blank">
                    <div class="inspirationAvailability galaxy">
                      Galaxy
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="inspiration updateLeak">
            <div class="inspirationTitle">
              [redacted] by alexis_0005
            </div>
            <div class="inspirationAvailabilitiesMultipleDevices">
              <div class="inspirationAvailabilities">
                <div class="inspirationAvailabilitiesDevice">
                  PC and Mobile
                </div>
                <div class="inspirationLinks">
                  <a href="#">
                    <div class="inspirationAvailability roblox">
                      Roblox
                    </div>
                  </a>
                </div>
            </div>
          </div>
        </div>
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    } else {
      document
        .getElementById("changelogMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[1] = 1;
          GoToChangelog();
        });
      document
        .getElementById("normalInformationMenuItemInView")
        .addEventListener("click", () => {
          subMenuIndex[1] = 0;
          GoToNormalInformation();
        });
    }
  }
  //#endregion
  //#region Infinities
  function GoToInfinities() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView" >
              ${
                player.options.ui.subMenuPosition == "Hidden"
                  ? ""
                  : "Milestones"
              }
          </div>
      </div>
      <div class="mainView">
        <div id="InfinitiesMilestones">
          <div class="milestone ${
            player.stats.infinityMilestones.pointInfinity == true
              ? "pointInfinityMilestone"
              : "lockedInfinityMilestone"
          }">
            <p class="milestoneReq">
              Infinite Points
            </p>
            <p class="milestoneEffect">???</p>
          </div>
        </div>
        <p class="info">These are the most important milestones in the game. Every single one of these are permanent and will provide boosts to layers below them</p>
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    }
  }
  //#endregion
  //#region Points
  function GoToPoints() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView">
            ${player.options.ui.subMenuPosition == "Hidden" ? "" : "Upgrades"}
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
                    <div class="upgradeDescription" id="pointUpgrade1Description">
                        Multiplies your point gain by ${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade1
                            .effectForPoints.effectBase
                        )}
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
            ${
              player.stats.prestigePoints.milestones.milestone1Unlocked == true
                ? `<div class="pointUpgrade" id="pointUpgrade3">                            
                <div id="pointUpgrade3Limit">
                  ${player.stats.points.upgrades.upgrade3Amount} / 100
                </div>
                <div class="upgradeText">
                    <div class="UpgradeTitle">
                        Upgrade 3
                    </div>
                    <div class="upgradeDescription" >
                        Multiplies your Prestige Point gain by 1.5
                    </div>
                    <div id="pointUpgrade3Effect">
                        Effect: x${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade3
                            .effectForPrestigePoints.currentEffect
                        )} Prestige Points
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
            </div>`
                : ""
            }
            ${
              player.stats.prestigePoints.milestones.milestone4Unlocked == true
                ? `<div class="pointUpgrade" id="pointUpgrade4">                            
                <div id="pointUpgrade4Limit">
                  ${player.stats.points.upgrades.upgrade4Amount} / 50
                </div>
                <div class="upgradeText">
                    <div class="UpgradeTitle">
                        Upgrade 4
                    </div>
                    <div class="upgradeDescription" >
                        Add +0.01 to Upgrade 1 base
                    </div>
                    <div id="pointUpgrade4Effect">
                        Effect: +${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade4
                            .effectForPoints.currentEffect
                        )} to Upgrade 1 base
                    </div>
                    <div id="pointUpgrade4Cost">
                        Cost: ${FormatCurrency(
                          playerStatsCalculated.points.upgrades.upgrade4.cost
                        )} points
                    </div>
                </div>
                <div class="buyUpgrade">
                  <div class="buyUpgradeItem buyOne" id="upgrade4BuyOne">Buy 1</div>
                  <div class="buyUpgradeItem buyMax" id="upgrade4BuyMax">Buy Max</div>
                </div>
            </div>`
                : ""
            }
        </div>
      </div>
    `;

    if (player.options.ui.subMenuPosition == "Hidden") {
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
    if (player.stats.prestigePoints.milestones.milestone1Unlocked == true) {
      document
        .getElementById("upgrade3BuyOne")
        .addEventListener("click", () => {
          if (
            player.stats.points.current >=
              playerStatsCalculated.points.upgrades.upgrade3.cost &&
            player.stats.points.upgrades.upgrade3Amount < 100
          ) {
            player.stats.points.current -=
              playerStatsCalculated.points.upgrades.upgrade3.cost;
            player.stats.points.upgrades.upgrade3Amount++;
            UpgradePointUpgrade3(player.stats.points.upgrades.upgrade3Amount);
            CalculatePlayerPointGainBoosts();
            UpdatePointUpgrade3Displays();
          }
        });

      document
        .getElementById("upgrade3BuyMax")
        .addEventListener("click", () => {
          while (
            player.stats.points.current >=
              playerStatsCalculated.points.upgrades.upgrade3.cost &&
            player.stats.points.upgrades.upgrade3Amount < 100
          ) {
            player.stats.points.current -=
              playerStatsCalculated.points.upgrades.upgrade3.cost;
            player.stats.points.upgrades.upgrade3Amount++;
            UpgradePointUpgrade3(player.stats.points.upgrades.upgrade3Amount);
          }
          CalculatePlayerPointGainBoosts();
          UpdatePointUpgrade3Displays();
        });
    }
    if (player.stats.prestigePoints.milestones.milestone4Unlocked == true) {
      document
        .getElementById("upgrade4BuyOne")
        .addEventListener("click", () => {
          if (
            player.stats.points.current >=
              playerStatsCalculated.points.upgrades.upgrade4.cost &&
            player.stats.points.upgrades.upgrade4Amount < 100
          ) {
            player.stats.points.current -=
              playerStatsCalculated.points.upgrades.upgrade4.cost;
            player.stats.points.upgrades.upgrade4Amount++;
            UpgradePointUpgrade4(player.stats.points.upgrades.upgrade4Amount);
            CalculatePlayerPointGainBoosts();
            UpdatePointUpgrade4Displays();
          }
        });

      document
        .getElementById("upgrade4BuyMax")
        .addEventListener("click", () => {
          while (
            player.stats.points.current >=
              playerStatsCalculated.points.upgrades.upgrade4.cost &&
            player.stats.points.upgrades.upgrade4Amount < 100
          ) {
            player.stats.points.current -=
              playerStatsCalculated.points.upgrades.upgrade4.cost;
            player.stats.points.upgrades.upgrade4Amount++;
            UpgradePointUpgrade4(player.stats.points.upgrades.upgrade4Amount);
          }
          CalculatePlayerPointGainBoosts();
          UpdatePointUpgrade4Displays();
        });
    }
  }
  //#endregion
  //#region Prestige Points
  function GoToPrestigePoints() {
    switch (subMenuIndex[4]) {
      case 0:
        GoToPrestigePointsUpgrades();
        break;
      case 1:
        GoToPrestigePointsMilestones();
        break;
      default:
        console.warn("Prestige points navigation broke");
        break;
    }
  }

  function GoToPrestigePointsUpgrades() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView">
            ${player.options.ui.subMenuPosition == "Hidden" ? "" : "Upgrades"}
          </div>
          <div class="subMenuItemInView" id="prestigePointsMilestonesSubMenu">
            ${player.options.ui.subMenuPosition == "Hidden" ? "" : "Milestones"}
          </div>
      </div>
      <div class="mainView">
        <div id="currencyView">
          You have ${FormatCurrency(
            player.stats.prestigePoints.current
          )} <span class="prestigePointsText"> Prestige Points </span>
          that multiply your points by x${FormatCurrency(
            playerStatsCalculated.prestigePoints.effectForPoints
          )}
        </div>
        <div class="cantReset" id="prestigeResetButton">
          <div id="prestigeResetButtonInner">
            <p class="resetAmount">+${FormatCurrency(
              Math.floor(
                Math.pow(
                  Math.pow(
                    Math.pow(player.stats.points.current / 1e4, 0.5) *
                      playerStatsCalculated.prestigePoints.gain.Mult,
                    playerStatsCalculated.prestigePoints.gain.Pow
                  ) /
                    playerStatsCalculated.prestigePoints.gain.ChallengeDivisor,
                  1 / playerStatsCalculated.prestigePoints.gain.ChallengeRoot
                )
              )
            )} Prestige Points<p>
            ${
              Math.floor(
                Math.pow(
                  Math.pow(
                    Math.pow(player.stats.points.current / 1e4, 0.5) *
                      playerStatsCalculated.prestigePoints.gain.Mult,
                    playerStatsCalculated.prestigePoints.gain.Pow
                  ) /
                    playerStatsCalculated.prestigePoints.gain.ChallengeDivisor,
                  1 / playerStatsCalculated.prestigePoints.gain.ChallengeRoot
                )
              ) < 1000
                ? `<p class="nextAmount">+1 at ${FormatCurrency(
                    Math.pow(
                      Math.pow(
                        Math.pow(
                          (Math.floor(
                            Math.pow(
                              Math.pow(
                                Math.pow(
                                  player.stats.points.current / 1e4,
                                  0.5
                                ) *
                                  playerStatsCalculated.prestigePoints.gain
                                    .Mult,
                                playerStatsCalculated.prestigePoints.gain.Pow
                              ) /
                                playerStatsCalculated.prestigePoints.gain
                                  .ChallengeDivisor,
                              1 /
                                playerStatsCalculated.prestigePoints.gain
                                  .ChallengeRoot
                            )
                          ) +
                            1) *
                            playerStatsCalculated.prestigePoints.gain
                              .ChallengeDivisor,
                          playerStatsCalculated.prestigePoints.gain
                            .ChallengeRoot
                        ) / playerStatsCalculated.prestigePoints.gain.Mult,
                        1 / playerStatsCalculated.prestigePoints.gain.Pow
                      ),
                      2
                    ) * 1e4
                  )} points</p>`
                : ""
            }
          </div>
        </div>
        <div class="prestigeUpgrades">
          ${
            player.stats.prestigePoints.milestones.milestone2Unlocked == true
              ? `
              <div class="upgradeRow">
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade11.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade11">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 1-1
                  </div>
                  <div class="upgradeDecription">
                    x2.5 points
                  </div>
                  <div class="upgradeCost">
                    10 PP
                  </div>
                </div>
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade12.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade12">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 1-2
                  </div>
                  <div class="upgradeDecription">
                    x2 Prestige points
                  </div>
                  <div class="upgradeCost">
                    10 PP
                  </div>
                </div>
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade13.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade13">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 1-3
                  </div>
                  <div class="upgradeDecription">
                    x5 points
                  </div>
                  <div class="upgradeCost">
                    25 PP
                  </div>
                </div>
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade14.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade14">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 1-4
                  </div>
                  <div class="upgradeDecription">
                    x5 Prestige points
                  </div>
                  <div class="upgradeCost">
                    500 PP
                  </div>
                </div>
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade15.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade15">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 1-5
                  </div>
                  <div class="upgradeDecription">
                    <p>Your points boost themselves </p>
                    <p>log<sub>10</sub>(10+points)</p>
                    <p id="prestigeUpgrade15Effect">Currently x${
                      playerStatsCalculated.prestigePoints.upgrades.upgrade15
                        .effectForPoints
                    } points</p>
                  </div>
                  <div class="upgradeCost">
                    2500 PP
                  </div>
                </div>
              </div>
            `
              : ``
          }
          ${
            player.stats.superPrestigePoints.challenges.challenge1.completed ==
            true
              ? `
              <div class="upgradeRow">
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade21.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade21">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 2-1
                  </div>
                  <div class="upgradeDecription">
                    x25 points
                  </div>
                  <div class="upgradeCost">
                    1e14 PP
                  </div>
                </div>
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade22.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade22">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 2-2
                  </div>
                  <div class="upgradeDecription">
                    x10 Prestige points
                  </div>
                  <div class="upgradeCost">
                    1e16 PP
                  </div>
                </div>
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade23.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade23">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 2-3
                  </div>
                  <div class="upgradeDecription">
                    x2 Super Prestige points
                  </div>
                  <div class="upgradeCost">
                    1e19 PP
                  </div>
                </div>
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade24.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade24">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 2-4
                  </div>
                  <div class="upgradeDecription">
                    x100 points
                  </div>
                  <div class="upgradeCost">
                    1e25 PP
                  </div>
                </div>
                <div class="prestigeUpgrade ${
                  player.stats.prestigePoints.upgrades.upgrade25.bought == true
                    ? "boughtUpgrade"
                    : ""
                }" id="prestigeUpgrade25">
                  <div class="prestigeUpgradeTitle">
                    Upgrade 2-5
                  </div>
                  <div class="upgradeDecription">
                    <p>Your prestige points boost themselves </p>
                    <p>log<sub>10</sub>(10+PP)</p>
                    <p id="prestigeUpgrade25Effect">Currently x${
                      playerStatsCalculated.prestigePoints.upgrades.upgrade25
                        .effectForPrestigePoints
                    } PP</p>
                  </div>
                  <div class="upgradeCost">
                    1e35 PP
                  </div>
                </div>
              </div>
            `
              : ``
          }
        </div>
      </div>
      `;

    currenyDisplay = document.getElementById("currencyView");

    if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    } else {
      document
        .getElementById("prestigePointsMilestonesSubMenu")
        .addEventListener("click", () => {
          subMenuIndex[4] = 1;
          GoToPrestigePointsMilestones();
        });
    }

    document
      .getElementById("prestigeResetButton")
      .addEventListener("click", () => {
        if (
          player.stats.points.current >= 1e4 &&
          Math.floor(
            Math.pow(
              Math.pow(
                Math.pow(player.stats.points.current / 1e4, 0.5) *
                  playerStatsCalculated.prestigePoints.gain.Mult,
                playerStatsCalculated.prestigePoints.gain.Pow
              ) / playerStatsCalculated.prestigePoints.gain.ChallengeDivisor,
              playerStatsCalculated.prestigePoints.gain.ChallengeRoot
            )
          ) >= 1
        ) {
          PrestigeReset();
        }
      });

    if (player.stats.prestigePoints.milestones.milestone2Unlocked == true) {
      document
        .getElementById("prestigeUpgrade11")
        .addEventListener("click", PurchasePrestigeUpgrade11);
      document
        .getElementById("prestigeUpgrade12")
        .addEventListener("click", PurchasePrestigeUpgrade12);
      document
        .getElementById("prestigeUpgrade13")
        .addEventListener("click", PurchasePrestigeUpgrade13);
      document
        .getElementById("prestigeUpgrade14")
        .addEventListener("click", PurchasePrestigeUpgrade14);
      document
        .getElementById("prestigeUpgrade15")
        .addEventListener("click", PurchasePrestigeUpgrade15);
    }

    if (
      player.stats.superPrestigePoints.challenges.challenge1.completed == true
    ) {
      document
        .getElementById("prestigeUpgrade21")
        .addEventListener("click", PurchasePrestigeUpgrade21);
      document
        .getElementById("prestigeUpgrade22")
        .addEventListener("click", PurchasePrestigeUpgrade22);
      document
        .getElementById("prestigeUpgrade23")
        .addEventListener("click", PurchasePrestigeUpgrade23);
      document
        .getElementById("prestigeUpgrade24")
        .addEventListener("click", PurchasePrestigeUpgrade24);
      document
        .getElementById("prestigeUpgrade25")
        .addEventListener("click", PurchasePrestigeUpgrade25);
    }
  }

  function GoToPrestigePointsMilestones() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView" id="prestigePointsUpgradesSubMenu">
            ${player.options.ui.subMenuPosition == "Hidden" ? "" : "Upgrades"}
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
            ${player.options.ui.subMenuPosition == "Hidden" ? "" : "Milestones"}
          </div>
      </div>
      <div class="mainView">
        <div id="currencyView">
          You have ${FormatCurrency(
            player.stats.prestigePoints.current
          )} <span class="prestigePointsText"> Prestige Points </span>
          that multiply your points by x${FormatCurrency(
            playerStatsCalculated.prestigePoints.effectForPoints
          )}
        </div>
        <div id="prestigeMilestones">
          <div class="${
            player.stats.prestigePoints.milestones.milestone1Unlocked == true
              ? "unlockedprestigeMilestone"
              : "lockedprestigeMilestone"
          }">
            <p class="milestoneReq">1 Prestige Point</p>
            <p class="milestoneEffect">Unlock a 3rd point upgrade</p>
          </div>
          ${
            player.stats.prestigePoints.milestones.milestone1Unlocked == true ||
            player.stats.superPrestigePoints.unlocked == true
              ? `
            <div class="${
              player.stats.prestigePoints.milestones.milestone2Unlocked == true
                ? "unlockedprestigeMilestone"
                : "lockedprestigeMilestone"
            }">
            <p class="milestoneReq">6 Prestige Points</p>
            <p class="milestoneEffect">Unlock the 1st row of prestige point upgrades</p>
          </div>
            `
              : ""
          }
          ${
            player.stats.prestigePoints.milestones.milestone2Unlocked == true ||
            player.stats.superPrestigePoints.unlocked == true
              ? `
            <div class="${
              player.stats.prestigePoints.milestones.milestone3Unlocked == true
                ? "unlockedprestigeMilestone"
                : "lockedprestigeMilestone"
            }">
            <p class="milestoneReq">1000 Prestige Points</p>
            <p class="milestoneEffect">Keep the 2nd point upgrade on prestige resets</p>
          </div>
            `
              : ""
          }
          ${
            player.stats.prestigePoints.milestones.milestone3Unlocked == true ||
            player.stats.superPrestigePoints.unlocked == true
              ? `
            <div class="${
              player.stats.prestigePoints.milestones.milestone4Unlocked == true
                ? "unlockedprestigeMilestone"
                : "lockedprestigeMilestone"
            }">
            <p class="milestoneReq">1e6 Prestige Points</p>
            <p class="milestoneEffect">Unlock the 4th point upgrade</p>
          </div>
            `
              : ""
          }
          ${
            player.stats.prestigePoints.milestones.milestone4Unlocked == true ||
            player.stats.superPrestigePoints.unlocked == true
              ? `
            <div class="${
              player.stats.prestigePoints.milestones.milestone5Unlocked ==
                true || player.stats.superPrestigePoints.unlocked == true
                ? "unlockedprestigeMilestone"
                : "lockedprestigeMilestone"
            }">
            <p class="milestoneReq">1e10 Prestige Points</p>
            <p class="milestoneEffect">Unlock the next layer</p>
          </div>
            `
              : ""
          }
          ${
            player.stats.prestigePoints.milestones.milestone5Unlocked == true ||
            player.stats.superPrestigePoints.unlocked == true
              ? `
            <div class="${
              player.stats.prestigePoints.milestones.milestone6Unlocked == true
                ? "unlockedprestigeMilestone"
                : "lockedprestigeMilestone"
            }">
            <p class="milestoneReq">1e50 Prestige Points</p>
            <p class="milestoneEffect">Keep the 4th point upgrade on prestige resets</p>
          </div>
            `
              : ""
          }
        </div>
      </div>
      `;

    currenyDisplay = document.getElementById("currencyView");
    if (player.options.ui.subMenuPosition == "Bottom") {
      document.getElementById("subMenuInView").classList.add("fixed-bottom");
    } else {
      document
        .getElementById("prestigePointsUpgradesSubMenu")
        .addEventListener("click", () => {
          subMenuIndex[4] = 0;
          GoToPrestigePointsUpgrades();
        });
    }
  }
  //#endregion
  //#region Super Prestige Points
  function GoToSuperPrestigePoints() {
    switch (subMenuIndex[5]) {
      case 0:
        GoToSuperPrestigeChallenges();
        break;
      case 1:
        GoToSuperPrestigePointsMilestones();
        break;
      default:
        console.log("Super prestige navigation broke");
        break;
    }
  }

  function GoToSuperPrestigeChallenges() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView selectedSubMenuItemInView">
            ${player.options.ui.subMenuPosition == "Hidden" ? "" : "Challenges"}
          </div>
          <div class="subMenuItemInView" id="superPrestigePointsMilestonesSubMenu">
            ${player.options.ui.subMenuPosition == "Hidden" ? "" : "Milestones"}
          </div>
      </div>
      <div class="mainView">
        <div id="currencyView">
          You have ${FormatCurrency(
            player.stats.superPrestigePoints.current
          )} <span class="superPrestigePointsText"> Super Prestige Points </span>
          that multiply your points by x${FormatCurrency(
            playerStatsCalculated.superPrestigePoints.effectForPoints
          )} and your <span class="prestigePointsText">prestige points</span> by x${FormatCurrency(
      playerStatsCalculated.superPrestigePoints.effectForPrestigePoints
    )}
        </div>
        <div class="cantReset" id="superPrestigeResetButton">
          <div id="superPrestigeResetButtonInner">
            <p class="resetAmount">+${FormatCurrency(
              Math.floor(
                Math.pow(
                  Math.pow(player.stats.prestigePoints.current / 1e10, 0.25) *
                    playerStatsCalculated.superPrestigePoints.gain.Mult,
                  playerStatsCalculated.superPrestigePoints.gain.Pow
                )
              )
            )} Super Prestige Points<p>
            ${
              Math.floor(
                Math.pow(
                  Math.floor(
                    Math.pow(player.stats.prestigePoints.current / 1e10, 0.25)
                  ) * playerStatsCalculated.superPrestigePoints.gain.Mult,
                  playerStatsCalculated.superPrestigePoints.gain.Pow
                )
              ) < 1000
                ? `<p class="nextAmount">+1 at ${FormatCurrency(
                    Math.pow(
                      Math.pow(
                        Math.pow(
                          Math.floor(
                            Math.pow(
                              player.stats.prestigePoints.current / 1e10,
                              0.25
                            )
                          ) *
                            playerStatsCalculated.superPrestigePoints.gain.Mult,
                          playerStatsCalculated.superPrestigePoints.gain.Pow
                        ) + 1,
                        1 / playerStatsCalculated.superPrestigePoints.gain.Pow
                      ) / playerStatsCalculated.superPrestigePoints.gain.Mult,
                      4
                    ) * 1e10
                  )} prestige points</p>`
                : ""
            }
          </div>
        </div>
        <div id="superPrestigeChallenges">
          <div class="challenge ${
            player.stats.superPrestigePoints.challenges.challenge1.completed ==
            true
              ? "completedSuperPrestigeChallenge"
              : ""
          }">
            <div class="challengeName">
              Super Prestige Challenge 1
            </div>
            <div class="challengeEffects">
              Effect: /50 points <br> /10 <span class="prestigePointsText">prestige points</span>
            </div>
            <div class="challengeGoal">
              Goal: 1e10 <span class="prestigePointsText">prestige points</span>
            </div>
            <div class="challengeGoal">
              Reward: Unlock a 2nd row of <span class="prestigePointsText">prestige point upgrades</span>
            </div> 
            <div class="enterExitChallenge ${
              player.stats.superPrestigePoints.challenges.challenge1
                .completed == true
                ? "completedChallenge"
                : ""
            }" id="superPrestigeChallenge1EnterExit">
              <p id="superPrestigeChallenge1EnterExitText" >Locked (2nd SP milestone)</p>
            </div>
          </div>
          ${
            player.stats.superPrestigePoints.challenges.challenge1.completed ==
            true
              ? `
              <div class="challenge ${
                player.stats.superPrestigePoints.challenges.challenge2
                  .completed == true
                  ? "completedSuperPrestigeChallenge"
                  : ""
              }">
            <div class="challengeName">
              Super Prestige Challenge 2
            </div>
            <div class="challengeEffects">
              Effect: ^0.5 points <br> ^0.5 <span class="prestigePointsText">prestige points</span>
            </div>
            <div class="challengeGoal">
              Goal: 1e10 <span class="prestigePointsText">prestige points</span>
            </div>
            <div class="challengeGoal">
              Reward: Unlock Prestige Point Generators in Super Prestige Points</span>
            </div> 
            <div class="enterExitChallenge ${
              player.stats.superPrestigePoints.challenges.challenge2
                .completed == true
                ? "completedChallenge"
                : ""
            }" id="superPrestigeChallenge2EnterExit">
              <p id="superPrestigeChallenge2EnterExitText" >Enter</p>
            </div>
          </div>
            `
              : ""
          }
        </div>
      </div>
      `;

    currenyDisplay = document.getElementById("currencyView");

    if (player.options.ui.subMenuPosition == "Hidden") {
      document.getElementById("subMenuInView").classList.add("subMenuHidden");
    } else {
      document
        .getElementById("superPrestigePointsMilestonesSubMenu")
        .addEventListener("click", () => {
          subMenuIndex[5] = 1;
          GoToSuperPrestigePointsMilestones();
        });
    }

    document
      .getElementById("superPrestigeResetButton")
      .addEventListener("click", () => {
        if (player.stats.prestigePoints.current >= 1e10) {
          SuperPrestigeReset();
        }
      });

    if (
      player.stats.superPrestigePoints.challenges.challenge1.completed == true
    ) {
      document.getElementById(
        "superPrestigeChallenge1EnterExitText"
      ).innerText = "Completed";
    } else if (
      player.stats.superPrestigePoints.challenges.challenge1.entered == true
    ) {
      document.getElementById(
        "superPrestigeChallenge1EnterExitText"
      ).innerText = "Exit Challenge";
      document
        .getElementById("superPrestigeChallenge1EnterExit")
        .addEventListener("click", ExitSuperPrestigeChallenge1);
    } else if (
      player.stats.superPrestigePoints.milestones.milestone2Unlocked == true
    ) {
      document.getElementById(
        "superPrestigeChallenge1EnterExitText"
      ).innerText = "Enter Challenge";
      document
        .getElementById("superPrestigeChallenge1EnterExit")
        .addEventListener("click", EnterSuperPrestigeChallenge1);
    } else {
      document.getElementById(
        "superPrestigeChallenge1EnterExitText"
      ).innerText = "Locked (2nd SP milestone)";
    }

    if (
      player.stats.superPrestigePoints.challenges.challenge1.completed == true
    ) {
      if (
        player.stats.superPrestigePoints.challenges.challenge2.completed == true
      ) {
        document.getElementById(
          "superPrestigeChallenge2EnterExitText"
        ).innerText = "Completed";
      } else if (
        player.stats.superPrestigePoints.challenges.challenge2.entered == true
      ) {
        document.getElementById(
          "superPrestigeChallenge2EnterExitText"
        ).innerText = "Exit Challenge";
        document
          .getElementById("superPrestigeChallenge2EnterExit")
          .addEventListener("click", ExitSuperPrestigeChallenge2);
      } else {
        document.getElementById(
          "superPrestigeChallenge2EnterExitText"
        ).innerText = "Enter Challenge";
        document
          .getElementById("superPrestigeChallenge2EnterExit")
          .addEventListener("click", EnterSuperPrestigeChallenge2);
      }
    }
  }

  function GoToSuperPrestigePointsMilestones() {
    view.innerHTML = `
      <div id="subMenuInView">
          <div class="subMenuItemInView" id="superPrestigePointsChallengesSubMenu">
            ${player.options.ui.subMenuPosition == "Hidden" ? "" : "Challenges"}
          </div>
          <div class="subMenuItemInView selectedSubMenuItemInView" >
            ${player.options.ui.subMenuPosition == "Hidden" ? "" : "Milestones"}
          </div>
      </div>
      <div class="mainView">
        <div id="currencyView">
          You have ${FormatCurrency(
            player.stats.superPrestigePoints.current
          )} <span class="superPrestigePointsText"> Super Prestige Points </span>
          that multiply your points by x${FormatCurrency(
            playerStatsCalculated.superPrestigePoints.effectForPoints
          )} and your <span class="prestigePointsText">prestige points</span> by x${FormatCurrency(
      playerStatsCalculated.superPrestigePoints.effectForPrestigePoints
    )}
        </div>
        <div id="prestigeMilestones">
          <div class="${
            player.stats.superPrestigePoints.milestones.milestone1Unlocked ==
            true
              ? "unlockedSuperPrestigeMilestone"
              : "lockedprestigeMilestone"
          }">
            <p class="milestoneReq">1 Super Prestige Point</p>
            <p class="milestoneEffect">Keep the 1st point upgrade on Prestige resets</p>
          </div>
          ${
            player.stats.superPrestigePoints.milestones.milestone1Unlocked ==
            true
              ? `
            <div class="${
              player.stats.superPrestigePoints.milestones.milestone2Unlocked ==
              true
                ? "unlockedSuperPrestigeMilestone"
                : "lockedprestigeMilestone"
            }">
            <p class="milestoneReq">5 Super Prestige Points</p>
            <p class="milestoneEffect">You can now enter the 1st challenge</p>
          </div>
            `
              : ""
          }
          ${
            player.stats.superPrestigePoints.milestones.milestone2Unlocked ==
            true
              ? `
            <div class="${
              player.stats.superPrestigePoints.milestones.milestone3Unlocked ==
              true
                ? "unlockedSuperPrestigeMilestone"
                : "lockedprestigeMilestone"
            }">
            <p class="milestoneReq">1e6 Super Prestige Points</p>
            <p class="milestoneEffect">Keep Prestige milestones on Super Prestige Resets</p>
          </div>
            `
              : ""
          }
          ${
            player.stats.superPrestigePoints.milestones.milestone3Unlocked ==
            true
              ? `
            <div class="${
              player.stats.superPrestigePoints.milestones.milestone4Unlocked ==
              true
                ? "unlockedSuperPrestigeMilestone"
                : "lockedprestigeMilestone"
            }">
            <p class="milestoneReq">1e10 Super Prestige Points</p>
            <p class="milestoneEffect">Keep the 1st row of Prestige upgrades on Super Prestige Resets</p>
          </div>
            `
              : ""
          }
        </div>
      </div>
      `;

    currenyDisplay = document.getElementById("currencyView");
    if (player.options.ui.subMenuPosition == "Bottom") {
      document.getElementById("subMenuInView").classList.add("fixed-bottom");
    } else {
      document
        .getElementById("superPrestigePointsChallengesSubMenu")
        .addEventListener("click", () => {
          subMenuIndex[5] = 0;
          GoToSuperPrestigeChallenges();
        });
    }
  }

  //#endregion
  //#region gain
  const GainMethod = () => () => {
    document.getElementById(
      "infinitiesText"
    ).innerText = `You have ${playerStatsCalculated.infinities.unique} unique infinities (${playerStatsCalculated.infinities.total} total)`;
    if (player.stats.points.current != Infinity) {
      player.stats.points.current +=
        (Math.pow(
          Math.pow(
            ((playerStatsCalculated.points.gain.base +
              playerStatsCalculated.points.gain.baseAdd) *
              playerStatsCalculated.points.gain.baseMult +
              playerStatsCalculated.points.gain.Add) *
              playerStatsCalculated.points.gain.Mult,
            playerStatsCalculated.points.gain.Pow
          ) / playerStatsCalculated.points.gain.ChallengeDivisor,
          1 / playerStatsCalculated.points.gain.ChallengeRoot
        ) *
          40) /
        1000;
      if (mainMenuIndex == 3) {
        currenyDisplay.innerHTML = `${FormatCurrency(
          player.stats.points.current
        )} points <br>
        You are gaining ${FormatCurrency(
          Math.pow(
            Math.pow(
              ((playerStatsCalculated.points.gain.base +
                playerStatsCalculated.points.gain.baseAdd) *
                playerStatsCalculated.points.gain.baseMult +
                playerStatsCalculated.points.gain.Add) *
                playerStatsCalculated.points.gain.Mult,
              playerStatsCalculated.points.gain.Pow
            ) / playerStatsCalculated.points.gain.ChallengeDivisor,
            1 / playerStatsCalculated.points.gain.ChallengeRoot
          )
        )} points every second`;
      }
      CalculatePlayerPointGainBoosts();

      if (
        player.stats.prestigePoints.unlocked == false &&
        player.stats.points.current >= 5000
      ) {
        player.stats.prestigePoints.unlocked = true;
        UnlockPrestigePoints();
      }
    }

    if (player.stats.prestigePoints.current != Infinity) {
      player.stats.prestigePoints.current +=
        player.stats.points.current != Infinity
          ? ((Math.floor(
              Math.pow(
                Math.pow(
                  Math.pow(player.stats.points.current / 1e4, 0.5) *
                    playerStatsCalculated.prestigePoints.gain.Mult,
                  playerStatsCalculated.prestigePoints.gain.Pow
                ) / playerStatsCalculated.prestigePoints.gain.ChallengeDivisor,
                1 / playerStatsCalculated.prestigePoints.gain.ChallengeRoot
              )
            ) /
              40) *
              playerStatsCalculated.prestigePoints.gain.passivePercent) /
            100
          : 0; //TODO: update this later when Inf point is possible

      CalculatePrestigePointBoost();
      if (mainMenuIndex == 4) {
        currenyDisplay.innerHTML = `
        You have ${FormatCurrency(
          player.stats.prestigePoints.current
        )} <span class="prestigePointsText"> Prestige Points </span>
          that multiply your points by x${FormatCurrency(
            playerStatsCalculated.prestigePoints.effectForPoints
          )}`;
        if (subMenuIndex[4] == 0) {
          UpdatePrestigeDisplays();
        }
      }
      CalculatePlayerPrestigePointGainBoosts();
    }

    if (player.stats.superPrestigePoints.current != Infinity) {
      player.stats.superPrestigePoints.current +=
        ((Math.floor(
          Math.pow(
            Math.pow(player.stats.points.current / 1e10, 0.25) *
              playerStatsCalculated.prestigePoints.gain.Mult,
            playerStatsCalculated.prestigePoints.gain.Pow
          )
        ) /
          40) *
          playerStatsCalculated.prestigePoints.gain.passivePercent) /
        100;

      if (mainMenuIndex == 5) {
        currenyDisplay.innerHTML = `
        You have ${FormatCurrency(
          player.stats.superPrestigePoints.current
        )} <span class="superPrestigePointsText"> Super Prestige Points </span>
          that multiply your points by x${FormatCurrency(
            playerStatsCalculated.superPrestigePoints.effectForPoints
          )} and your <span class="prestigePointsText">prestige points</span> by x${FormatCurrency(
          playerStatsCalculated.superPrestigePoints.effectForPrestigePoints
        )}`;
        if (subMenuIndex[5] == 0) {
          UpdateSuperPrestigeDisplays();
        }
      }

      CalculateSuperPrestigePointBoost();
    }
  };

  let gain = setInterval(GainMethod(), 25);

  const FormatCurrency = (currencyToFormat) => {
    let result = Math.floor(currencyToFormat).toString();
    if (currencyToFormat < 10) {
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

  const CalculatePlayerPointGainBoosts = () => {
    if (player.stats.prestigePoints.upgrades.upgrade15.bought == true) {
      playerStatsCalculated.prestigePoints.upgrades.upgrade15.effectForPoints =
        Math.log10(10 + player.stats.points.current);
    }
    playerStatsCalculated.points.gain.Mult =
      playerStatsCalculated.points.upgrades.upgrade1.effectForPoints
        .currentEffect *
      playerStatsCalculated.points.upgrades.upgrade2.effectForPoints
        .currentEffect *
      playerStatsCalculated.prestigePoints.effectForPoints *
      playerStatsCalculated.prestigePoints.upgrades.upgrade11.effectForPoints *
      playerStatsCalculated.prestigePoints.upgrades.upgrade13.effectForPoints *
      playerStatsCalculated.prestigePoints.upgrades.upgrade15.effectForPoints *
      playerStatsCalculated.prestigePoints.upgrades.upgrade21.effectForPoints *
      playerStatsCalculated.prestigePoints.upgrades.upgrade24.effectForPoints *
      playerStatsCalculated.superPrestigePoints.effectForPoints;

    playerStatsCalculated.points.gain.Pow =
      1 / playerStatsCalculated.points.gain.ChallengeRoot;
  };

  const CalculatePlayerPrestigePointGainBoosts = () => {
    if (player.stats.prestigePoints.upgrades.upgrade25.bought == true) {
      playerStatsCalculated.prestigePoints.upgrades.upgrade25.effectForPrestigePoints =
        Math.log10(10 + player.stats.prestigePoints.current);
    }
    playerStatsCalculated.prestigePoints.gain.Mult =
      playerStatsCalculated.points.upgrades.upgrade3.effectForPrestigePoints
        .currentEffect *
      playerStatsCalculated.prestigePoints.upgrades.upgrade12
        .effectForPrestigePoints *
      playerStatsCalculated.prestigePoints.upgrades.upgrade14
        .effectForPrestigePoints *
      playerStatsCalculated.superPrestigePoints.effectForPrestigePoints *
      playerStatsCalculated.prestigePoints.upgrades.upgrade22
        .effectForPrestigePoints *
      playerStatsCalculated.prestigePoints.upgrades.upgrade25
        .effectForPrestigePoints;
  };

  const CalculatePlayerSuperPrestigePointGainBoosts = () => {
    playerStatsCalculated.superPrestigePoints.gain.Mult =
      playerStatsCalculated.prestigePoints.upgrades.upgrade23.effectForSuperPrestigePoints;
  };

  //#endregion
  //#region point upgrades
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
      Math.floor(Math.log2(currentAmount))
    );
    playerStatsCalculated.points.upgrades.upgrade3.effectForPrestigePoints.currentEffect *=
      playerStatsCalculated.points.upgrades.upgrade3.effectForPrestigePoints.effectBase;
  };

  const UpgradePointUpgrade4 = (currentAmount) => {
    playerStatsCalculated.points.upgrades.upgrade4.cost *= Math.pow(
      2,
      currentAmount
    );
    playerStatsCalculated.points.upgrades.upgrade4.effectForPoints.currentEffect +=
      playerStatsCalculated.points.upgrades.upgrade4.effectForPoints.effectBase;

    playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.effectBase =
      2 +
      playerStatsCalculated.points.upgrades.upgrade4.effectForPoints
        .currentEffect;

    playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect =
      Math.pow(
        playerStatsCalculated.points.upgrades.upgrade1.effectForPoints
          .effectBase,
        player.stats.points.upgrades.upgrade1Amount
      );
  };

  const UpdatePointUpgrade1Displays = () => {
    document.getElementById("pointUpgrade1Limit").innerText =
      player.stats.points.upgrades.upgrade1Amount + " / 250";
    document.getElementById("pointUpgrade1Effect").innerText =
      "Effect: x" +
      FormatCurrency(
        playerStatsCalculated.points.upgrades.upgrade1.effectForPoints
          .currentEffect
      ) +
      " points";
    document.getElementById("pointUpgrade1Cost").innerText =
      "Cost: " +
      FormatCurrency(playerStatsCalculated.points.upgrades.upgrade1.cost) +
      " points";
  };

  const UpdatePointUpgrade2Displays = () => {
    document.getElementById("pointUpgrade2Limit").innerText =
      player.stats.points.upgrades.upgrade2Amount + " / 250";

    document.getElementById("pointUpgrade2Effect").innerText =
      "Effect: x" +
      FormatCurrency(
        playerStatsCalculated.points.upgrades.upgrade2.effectForPoints
          .currentEffect
      ) +
      " points";
    document.getElementById("pointUpgrade2Cost").innerText =
      "Cost: " +
      FormatCurrency(playerStatsCalculated.points.upgrades.upgrade2.cost) +
      " points";
  };

  const UpdatePointUpgrade3Displays = () => {
    document.getElementById("pointUpgrade3Limit").innerText =
      player.stats.points.upgrades.upgrade3Amount + " / 100";

    document.getElementById("pointUpgrade3Effect").innerHTML =
      "Effect: x" +
      FormatCurrency(
        playerStatsCalculated.points.upgrades.upgrade3.effectForPrestigePoints
          .currentEffect
      ) +
      " Prestige Points";
    document.getElementById("pointUpgrade3Cost").innerText =
      "Cost: " +
      FormatCurrency(playerStatsCalculated.points.upgrades.upgrade3.cost) +
      " points";

    CalculatePlayerPrestigePointGainBoosts();
  };

  const UpdatePointUpgrade4Displays = () => {
    document.getElementById("pointUpgrade4Limit").innerText =
      player.stats.points.upgrades.upgrade4Amount + " / 50";

    document.getElementById("pointUpgrade4Effect").innerText =
      "Effect: +" +
      FormatCurrency(
        playerStatsCalculated.points.upgrades.upgrade4.effectForPoints
          .currentEffect
      ) +
      " to Upgrade 1 base";
    document.getElementById("pointUpgrade4Cost").innerText =
      "Cost: " +
      FormatCurrency(playerStatsCalculated.points.upgrades.upgrade4.cost) +
      " points";

    document.getElementById("pointUpgrade1Effect").innerText =
      "Effect: x" +
      FormatCurrency(
        playerStatsCalculated.points.upgrades.upgrade1.effectForPoints
          .currentEffect
      ) +
      " points";

    document.getElementById(
      "pointUpgrade1Description"
    ).innerText = `Multiplies your point gain by ${FormatCurrency(
      playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.effectBase
    )}`;
  };
  //#endregion
  //#region prestige point upgrades
  const UnlockPrestigePoints = () => {
    document.getElementById("prestige").innerHTML = `
            <div class="layerMenuItemTitle prestigePointsBackground">
                <p>Prestige</p>
            </div>`;
    document.getElementById("layerMenuItems").innerHTML += `
        <div class="menuItem" id="superPrestige">
            <div class="layerMenuItemTitle">
                <p>1e10 PP</p>
            </div>
        </div>`;

    document.getElementById("points").addEventListener("click", () => {
      mainMenuIndex = 3;
      GoToPoints();
    });

    document.getElementById("prestige").addEventListener("click", () => {
      mainMenuIndex = 4;
      GoToPrestigePoints();
    });

    subMenuIndex.push(0);
    subMenuLimits.push(1);
  };

  const PrestigeReset = () => {
    player.stats.prestigePoints.current += Math.floor(
      Math.pow(
        Math.pow(
          Math.pow(player.stats.points.current / 1e4, 0.5) *
            playerStatsCalculated.prestigePoints.gain.Mult,
          playerStatsCalculated.prestigePoints.gain.Pow
        ) / playerStatsCalculated.prestigePoints.gain.ChallengeDivisor,
        1 / playerStatsCalculated.prestigePoints.gain.ChallengeRoot
      )
    );
    ResetPointsLayer(1);
    CalculatePrestigePointBoost();
    CheckForPrestigeMilestones();
  };

  const ResetPointsLayer = (layerReset) => {
    if (
      !(
        player.stats.superPrestigePoints.milestones.milestone1Unlocked ==
          true && layerReset == 1
      )
    ) {
      player.stats.points.upgrades.upgrade1Amount = 0;
      playerStatsCalculated.points.upgrades.upgrade1.cost = 5;
      playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect = 1;
    }
    if (
      !(
        player.stats.superPrestigePoints.milestones.milestone3Unlocked ==
          true && layerReset == 1
      )
    ) {
      player.stats.points.upgrades.upgrade2Amount = 0;
      playerStatsCalculated.points.upgrades.upgrade2.cost = 10;
      playerStatsCalculated.points.upgrades.upgrade2.effectForPoints.currentEffect = 1;
    }
    player.stats.points.upgrades.upgrade3Amount = 0;
    playerStatsCalculated.points.upgrades.upgrade3.cost = 1000;
    playerStatsCalculated.points.upgrades.upgrade3.effectForPrestigePoints.currentEffect = 1;
    if (
      !(
        player.stats.prestigePoints.milestones.milestone6Unlocked == true &&
        layerReset == 1
      )
    ) {
      player.stats.points.upgrades.upgrade4Amount = 0;
      playerStatsCalculated.points.upgrades.upgrade4.cost = 5000;
      playerStatsCalculated.points.upgrades.upgrade4.effectForPoints.currentEffect = 0;
      playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.effectBase = 2;
      playerStatsCalculated.points.upgrades.upgrade1.effectForPoints.currentEffect =
        Math.pow(
          playerStatsCalculated.points.upgrades.upgrade1.effectForPoints
            .effectBase,
          player.stats.points.upgrades.upgrade1Amount
        );
    }

    CalculatePlayerPointGainBoosts();
    player.stats.points.current = 0;
  };

  const CalculatePrestigePointBoost = () => {
    playerStatsCalculated.prestigePoints.effectForPoints =
      1 + Math.pow(player.stats.prestigePoints.current, 0.5);
  };

  const CheckForPrestigeMilestones = () => {
    if (
      player.stats.prestigePoints.current >= 1 &&
      player.stats.prestigePoints.milestones.milestone1Unlocked == false
    ) {
      AddNotification("Milestone", "1 PP", "notificationPrestigeMilestone");
      player.stats.prestigePoints.milestones.milestone1Unlocked = true;
    }
    if (
      player.stats.prestigePoints.current >= 6 &&
      player.stats.prestigePoints.milestones.milestone2Unlocked != true
    ) {
      AddNotification("Milestone", "6 PP", "notificationPrestigeMilestone");
      player.stats.prestigePoints.milestones.milestone2Unlocked = true;
      GoToPrestigePointsUpgrades();
    }
    if (
      player.stats.prestigePoints.current >= 1000 &&
      player.stats.prestigePoints.milestones.milestone3Unlocked != true
    ) {
      AddNotification("Milestone", "1000 PP", "notificationPrestigeMilestone");
      player.stats.prestigePoints.milestones.milestone3Unlocked = true;
    }
    if (
      player.stats.prestigePoints.current >= 1e6 &&
      player.stats.prestigePoints.milestones.milestone4Unlocked != true
    ) {
      AddNotification("Milestone", "1e6 PP", "notificationPrestigeMilestone");
      player.stats.prestigePoints.milestones.milestone4Unlocked = true;
    }
    if (
      player.stats.prestigePoints.current >= 1e10 &&
      player.stats.prestigePoints.milestones.milestone5Unlocked != true &&
      player.stats.superPrestigePoints.unlocked != true
    ) {
      AddNotification("Milestone", "1e10 PP", "notificationPrestigeMilestone");
      player.stats.prestigePoints.milestones.milestone5Unlocked = true;
      if (player.stats.superPrestigePoints.unlocked == false) {
        player.stats.superPrestigePoints.unlocked = true;
        UnlockSuperPrestige();
      }
    }
    if (
      player.stats.prestigePoints.current >= 1e50 &&
      player.stats.prestigePoints.milestones.milestone6Unlocked != true
    ) {
      AddNotification("Milestone", "1e50 PP", "notificationPrestigeMilestone");
      player.stats.prestigePoints.milestones.milestone6Unlocked = true;
    }
  };

  const PurchasePrestigeUpgrade11 = () => {
    if (player.stats.prestigePoints.current >= 10) {
      player.stats.prestigePoints.current -= 10;
      player.stats.prestigePoints.upgrades.upgrade11.bought = true;
      document
        .getElementById("prestigeUpgrade11")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade11.effectForPoints = 2.5;
      CalculatePrestigePointBoost();
      CalculatePlayerPointGainBoosts();
    }
  };

  const PurchasePrestigeUpgrade12 = () => {
    if (player.stats.prestigePoints.current >= 10) {
      player.stats.prestigePoints.current -= 10;
      player.stats.prestigePoints.upgrades.upgrade12.bought = true;
      document
        .getElementById("prestigeUpgrade12")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade12.effectForPrestigePoints = 2;
      CalculatePrestigePointBoost();
      CalculatePlayerPrestigePointGainBoosts();
    }
  };

  const PurchasePrestigeUpgrade13 = () => {
    if (player.stats.prestigePoints.current >= 25) {
      player.stats.prestigePoints.current -= 25;
      player.stats.prestigePoints.upgrades.upgrade13.bought = true;
      document
        .getElementById("prestigeUpgrade13")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade13.effectForPoints = 5;
      CalculatePrestigePointBoost();
      CalculatePlayerPointGainBoosts();
    }
  };

  const PurchasePrestigeUpgrade14 = () => {
    if (player.stats.prestigePoints.current >= 500) {
      player.stats.prestigePoints.current -= 500;
      player.stats.prestigePoints.upgrades.upgrade14.bought = true;
      document
        .getElementById("prestigeUpgrade14")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade14.effectForPrestigePoints = 5;
      CalculatePrestigePointBoost();
      CalculatePlayerPrestigePointGainBoosts();
    }
  };

  const PurchasePrestigeUpgrade15 = () => {
    if (player.stats.prestigePoints.current >= 2500) {
      player.stats.prestigePoints.current -= 2500;
      player.stats.prestigePoints.upgrades.upgrade15.bought = true;
      document
        .getElementById("prestigeUpgrade15")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade15.effectForPoints =
        Math.log10(player.stats.points.current);
      CalculatePrestigePointBoost();
      CalculatePlayerPointGainBoosts();
    }
  };

  const PurchasePrestigeUpgrade21 = () => {
    if (player.stats.prestigePoints.current >= 1e14) {
      player.stats.prestigePoints.current -= 1e14;
      player.stats.prestigePoints.upgrades.upgrade21.bought = true;
      document
        .getElementById("prestigeUpgrade21")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade21.effectForPoints = 25;
      CalculatePrestigePointBoost();
      CalculatePlayerPointGainBoosts();
    }
  };

  const PurchasePrestigeUpgrade22 = () => {
    if (player.stats.prestigePoints.current >= 1e16) {
      player.stats.prestigePoints.current -= 1e16;
      player.stats.prestigePoints.upgrades.upgrade22.bought = true;
      document
        .getElementById("prestigeUpgrade22")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade22.effectForPrestigePoints = 10;
      CalculatePrestigePointBoost();
      CalculatePlayerPrestigePointGainBoosts();
    }
  };

  const PurchasePrestigeUpgrade23 = () => {
    if (player.stats.prestigePoints.current >= 1e19) {
      player.stats.prestigePoints.current -= 1e19;
      player.stats.prestigePoints.upgrades.upgrade23.bought = true;
      document
        .getElementById("prestigeUpgrade23")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade23.effectForSuperPrestigePoints = 2;
      CalculatePrestigePointBoost();
      CalculatePlayerSuperPrestigePointGainBoosts();
    }
  };

  const PurchasePrestigeUpgrade24 = () => {
    if (player.stats.prestigePoints.current >= 1e25) {
      player.stats.prestigePoints.current -= 1e25;
      player.stats.prestigePoints.upgrades.upgrade24.bought = true;
      document
        .getElementById("prestigeUpgrade24")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade24.effectForPoints = 100;
      CalculatePrestigePointBoost();
      CalculatePlayerPointGainBoosts();
    }
  };

  const PurchasePrestigeUpgrade25 = () => {
    if (player.stats.prestigePoints.current >= 1e35) {
      player.stats.prestigePoints.current -= 1e35;
      player.stats.prestigePoints.upgrades.upgrade25.bought = true;
      document
        .getElementById("prestigeUpgrade25")
        .classList.add("boughtUpgrade");
      playerStatsCalculated.prestigePoints.upgrades.upgrade25.effectForPoints =
        Math.log10(player.stats.points.current);
      CalculatePrestigePointBoost();
      CalculatePlayerPrestigePointGainBoosts();
    }
  };

  const UpdatePrestigeDisplays = () => {
    document.getElementById(
      "prestigeResetButtonInner"
    ).innerHTML = `<p class="resetAmount">+${FormatCurrency(
      Math.floor(
        Math.pow(
          Math.pow(
            Math.pow(player.stats.points.current / 1e4, 0.5) *
              playerStatsCalculated.prestigePoints.gain.Mult,
            playerStatsCalculated.prestigePoints.gain.Pow
          ) / playerStatsCalculated.prestigePoints.gain.ChallengeDivisor,
          1 / playerStatsCalculated.prestigePoints.gain.ChallengeRoot
        )
      )
    )} Prestige Points<p>
          ${
            Math.floor(
              Math.pow(
                Math.pow(
                  Math.pow(player.stats.points.current / 1e4, 0.5) *
                    playerStatsCalculated.prestigePoints.gain.Mult,
                  playerStatsCalculated.prestigePoints.gain.Pow
                ) / playerStatsCalculated.prestigePoints.gain.ChallengeDivisor,
                1 / playerStatsCalculated.prestigePoints.gain.ChallengeRoot
              )
            ) < 1000
              ? `<p class="nextAmount">+1 at ${FormatCurrency(
                  Math.pow(
                    Math.pow(
                      Math.pow(
                        Math.floor(
                          Math.pow(
                            Math.pow(
                              Math.pow(player.stats.points.current / 1e4, 0.5) *
                                playerStatsCalculated.prestigePoints.gain.Mult,
                              playerStatsCalculated.prestigePoints.gain.Pow
                            ) /
                              playerStatsCalculated.prestigePoints.gain
                                .ChallengeDivisor,
                            1 /
                              playerStatsCalculated.prestigePoints.gain
                                .ChallengeRoot
                          )
                        ) + 1,
                        playerStatsCalculated.prestigePoints.gain.ChallengeRoot
                      ) *
                        playerStatsCalculated.prestigePoints.gain
                          .ChallengeDivisor,
                      1 / playerStatsCalculated.prestigePoints.gain.Pow
                    ) / playerStatsCalculated.prestigePoints.gain.Mult,
                    2
                  ) * 1e4
                )} points</p>`
              : ""
          }`;

    if (
      player.stats.points.current >= 1e4 &&
      Math.floor(
        Math.pow(
          Math.pow(
            Math.pow(player.stats.points.current / 1e4, 0.5) *
              playerStatsCalculated.prestigePoints.gain.Mult,
            playerStatsCalculated.prestigePoints.gain.Pow
          ) / playerStatsCalculated.prestigePoints.gain.ChallengeDivisor,
          playerStatsCalculated.prestigePoints.gain.ChallengeRoot
        )
      ) >= 1
    ) {
      document
        .getElementById("prestigeResetButton")
        .classList.add("canResetPrestige");
    } else {
      document
        .getElementById("prestigeResetButton")
        .classList.remove("canResetPrestige");
    }

    if (player.stats.prestigePoints.milestones.milestone2Unlocked == true) {
      if (
        player.stats.prestigePoints.current >= 10 &&
        player.stats.prestigePoints.upgrades.upgrade11.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade11")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade11")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (
        player.stats.prestigePoints.current >= 10 &&
        player.stats.prestigePoints.upgrades.upgrade12.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade12")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade12")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (
        player.stats.prestigePoints.current >= 25 &&
        player.stats.prestigePoints.upgrades.upgrade13.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade13")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade13")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (
        player.stats.prestigePoints.current >= 500 &&
        player.stats.prestigePoints.upgrades.upgrade14.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade14")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade14")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (
        player.stats.prestigePoints.current >= 2500 &&
        player.stats.prestigePoints.upgrades.upgrade15.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade15")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade15")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (player.stats.prestigePoints.upgrades.upgrade15.bought == true) {
        document.getElementById(
          "prestigeUpgrade15Effect"
        ).innerHTML = `Currently x${FormatCurrency(
          playerStatsCalculated.prestigePoints.upgrades.upgrade15
            .effectForPoints
        )} points`;
      }
    }

    if (
      player.stats.superPrestigePoints.challenges.challenge1.completed == true
    ) {
      if (
        player.stats.prestigePoints.current >= 1e14 &&
        player.stats.prestigePoints.upgrades.upgrade21.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade21")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade21")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (
        player.stats.prestigePoints.current >= 1e16 &&
        player.stats.prestigePoints.upgrades.upgrade22.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade22")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade22")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (
        player.stats.prestigePoints.current >= 1e19 &&
        player.stats.prestigePoints.upgrades.upgrade23.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade23")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade23")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (
        player.stats.prestigePoints.current >= 1e25 &&
        player.stats.prestigePoints.upgrades.upgrade24.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade24")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade24")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (
        player.stats.prestigePoints.current >= 1e35 &&
        player.stats.prestigePoints.upgrades.upgrade25.bought == false
      ) {
        document
          .getElementById("prestigeUpgrade25")
          .classList.add("purchaseablePrestigeUpgrade");
      } else {
        document
          .getElementById("prestigeUpgrade25")
          .classList.remove("purchaseablePrestigeUpgrade");
      }

      if (player.stats.prestigePoints.upgrades.upgrade25.bought == true) {
        document.getElementById(
          "prestigeUpgrade25Effect"
        ).innerText = `Currently x${FormatCurrency(
          playerStatsCalculated.prestigePoints.upgrades.upgrade25
            .effectForPrestigePoints
        )} PP`;
      }
    }
  };
  //#endregion
  //#region Super Prestige Upgrades
  const UnlockSuperPrestige = () => {
    document.getElementById("superPrestige").innerHTML = `
            <div class="layerMenuItemTitle superPrestigePointsBackground">
                <p>Super Prestige</p>
            </div>`;
    document.getElementById("layerMenuItems").innerHTML += `
        <div class="menuItem" id="hyperPrestige">
            <div class="layerMenuItemTitle">
                <p>?? SP</p>
            </div>
        </div>`;

    document.getElementById("points").addEventListener("click", () => {
      mainMenuIndex = 3;
      GoToPoints();
    });

    document.getElementById("prestige").addEventListener("click", () => {
      mainMenuIndex = 4;
      GoToPrestigePoints();
    });

    document.getElementById("superPrestige").addEventListener("click", () => {
      mainMenuIndex = 5;
      GoToSuperPrestigePoints();
    });

    subMenuIndex.push(0);
    subMenuLimits.push(1);
  };

  const CalculateSuperPrestigePointBoost = () => {
    playerStatsCalculated.superPrestigePoints.effectForPoints = Math.pow(
      1 + player.stats.superPrestigePoints.current,
      2
    );
    playerStatsCalculated.superPrestigePoints.effectForPrestigePoints =
      1 + Math.pow(player.stats.superPrestigePoints.current, 0.5);
  };

  const CheckForSuperPrestigeMilestones = () => {
    if (
      player.stats.superPrestigePoints.current >= 1 &&
      player.stats.superPrestigePoints.milestones.milestone1Unlocked == false
    ) {
      AddNotification(
        "Milestone",
        "1 SP",
        "notificationSuperPrestigeMilestone"
      );
      player.stats.superPrestigePoints.milestones.milestone1Unlocked = true;
    }
    if (
      player.stats.superPrestigePoints.current >= 5 &&
      player.stats.superPrestigePoints.milestones.milestone2Unlocked != true
    ) {
      AddNotification(
        "Milestone",
        "5 SP",
        "notificationSuperPrestigeMilestone"
      );
      player.stats.superPrestigePoints.milestones.milestone2Unlocked = true;
      GoToSuperPrestigeChallenges();
    }
    if (
      player.stats.superPrestigePoints.current >= 1e6 &&
      player.stats.superPrestigePoints.milestones.milestone3Unlocked != true
    ) {
      AddNotification(
        "Milestone",
        "1e6 SP",
        "notificationSuperPrestigeMilestone"
      );
      player.stats.superPrestigePoints.milestones.milestone3Unlocked = true;
    }
    if (
      player.stats.superPrestigePoints.current >= 1e10 &&
      player.stats.superPrestigePoints.milestones.milestone4Unlocked != true
    ) {
      AddNotification(
        "Milestone",
        "1e10 SP",
        "notificationSuperPrestigeMilestone"
      );
      player.stats.superPrestigePoints.milestones.milestone4Unlocked = true;
    }
  };

  const UpdateSuperPrestigeDisplays = () => {
    document.getElementById(
      "superPrestigeResetButtonInner"
    ).innerHTML = `<p class="resetAmount">+${FormatCurrency(
      Math.floor(
        Math.pow(
          Math.pow(player.stats.prestigePoints.current / 1e10, 0.25) *
            playerStatsCalculated.superPrestigePoints.gain.Mult,
          playerStatsCalculated.superPrestigePoints.gain.Pow
        )
      )
    )} Super Prestige Points<p>
          ${
            Math.floor(
              Math.pow(
                Math.pow(player.stats.prestigePoints.current / 1e10, 0.25) *
                  playerStatsCalculated.superPrestigePoints.gain.Mult,
                playerStatsCalculated.superPrestigePoints.gain.Pow
              )
            ) < 1000
              ? `<p class="nextAmount">+1 at ${FormatCurrency(
                  Math.pow(
                    Math.pow(
                      Math.floor(
                        Math.pow(
                          Math.pow(
                            player.stats.prestigePoints.current / 1e10,
                            0.25
                          ) *
                            playerStatsCalculated.superPrestigePoints.gain.Mult,
                          playerStatsCalculated.superPrestigePoints.gain.Pow
                        )
                      ) + 1,
                      1 / playerStatsCalculated.superPrestigePoints.gain.Pow
                    ) / playerStatsCalculated.superPrestigePoints.gain.Mult,
                    4
                  ) * 1e10
                )} prestige points</p>`
              : ""
          }`;

    if (player.stats.prestigePoints.current >= 1e10) {
      document
        .getElementById("superPrestigeResetButton")
        .classList.add("canResetSuperPrestige");
    } else {
      document
        .getElementById("superPrestigeResetButton")
        .classList.remove("canResetSuperPrestige");
    }
  };

  const SuperPrestigeReset = () => {
    player.stats.superPrestigePoints.current += Math.floor(
      Math.pow(
        Math.pow(player.stats.prestigePoints.current / 1e10, 0.25) *
          playerStatsCalculated.superPrestigePoints.gain.Mult,
        playerStatsCalculated.superPrestigePoints.gain.Pow
      )
    );
    clearInterval(gain);
    ResetPrestigeLayer(2);
    CalculateSuperPrestigePointBoost();
    CheckForSuperPrestigeMilestones();
    gain = setInterval(GainMethod(), 25);
  };

  const ResetPrestigeLayer = (layerReset) => {
    player.stats.prestigePoints.current = 0;
    if (
      !(
        layerReset == 2 &&
        player.stats.superPrestigePoints.milestones.milestone3Unlocked == true
      )
    ) {
      player.stats.prestigePoints.milestones.milestone1Unlocked = false;
      player.stats.prestigePoints.milestones.milestone2Unlocked = false;
      player.stats.prestigePoints.milestones.milestone3Unlocked = false;
      player.stats.prestigePoints.milestones.milestone4Unlocked = false;
    }

    if (
      !(
        layerReset == 2 &&
        player.stats.superPrestigePoints.milestones.milestone4Unlocked == true
      )
    ) {
      player.stats.prestigePoints.upgrades.upgrade11.bought = false;
      player.stats.prestigePoints.upgrades.upgrade12.bought = false;
      player.stats.prestigePoints.upgrades.upgrade13.bought = false;
      player.stats.prestigePoints.upgrades.upgrade14.bought = false;
      player.stats.prestigePoints.upgrades.upgrade15.bought = false;
      playerStatsCalculated.prestigePoints.upgrades.upgrade11.effectForPoints = 1;
      playerStatsCalculated.prestigePoints.upgrades.upgrade13.effectForPoints = 1;
      playerStatsCalculated.prestigePoints.upgrades.upgrade15.effectForPoints = 1;
      playerStatsCalculated.prestigePoints.upgrades.upgrade12.effectForPrestigePoints = 1;
      playerStatsCalculated.prestigePoints.upgrades.upgrade14.effectForPrestigePoints = 1;
    }
    player.stats.prestigePoints.upgrades.upgrade21.bought = false;
    player.stats.prestigePoints.upgrades.upgrade22.bought = false;
    player.stats.prestigePoints.upgrades.upgrade23.bought = false;
    player.stats.prestigePoints.upgrades.upgrade24.bought = false;
    player.stats.prestigePoints.upgrades.upgrade25.bought = false;
    playerStatsCalculated.prestigePoints.upgrades.upgrade21.effectForPoints = 1;
    playerStatsCalculated.prestigePoints.upgrades.upgrade24.effectForPoints = 1;
    playerStatsCalculated.prestigePoints.upgrades.upgrade22.effectForPrestigePoints = 1;
    playerStatsCalculated.prestigePoints.upgrades.upgrade25.effectForPrestigePoints = 1;
    playerStatsCalculated.prestigePoints.upgrades.upgrade23.effectForSuperPrestigePoints = 1;
    ResetPointsLayer(2);
    CalculatePlayerPrestigePointGainBoosts();
    CalculatePlayerSuperPrestigePointGainBoosts();
  };

  let challengeChecker;

  const EnterSuperPrestigeChallenge1 = () => {
    player.stats.superPrestigePoints.challenges.challenge1.entered = true;
    playerStatsCalculated.points.gain.ChallengeDivisor = 50;
    playerStatsCalculated.prestigePoints.gain.ChallengeDivisor = 10;
    challengeChecker = setInterval(
      CheckForSuperPrestigeChallenge1Completion,
      1000
    );
    document.getElementById("superPrestigeChallenge1EnterExitText").innerText =
      "Exit Challenge";
    document
      .getElementById("superPrestigeChallenge1EnterExit")
      .addEventListener("click", ExitSuperPrestigeChallenge1);
    ResetPrestigeLayer();
  };

  const CheckForSuperPrestigeChallenge1Completion = () => {
    if (player.stats.prestigePoints.current >= 1e10) {
      player.stats.superPrestigePoints.challenges.challenge1.completed = true;
      ExitSuperPrestigeChallenge1();
      AddNotification(
        "Challenge complete",
        "SP Challenge 1",
        "notificationSuperPrestigeMilestone"
      );
      GoToPrestigePointsUpgrades();
    }
  };

  const ExitSuperPrestigeChallenge1 = () => {
    player.stats.superPrestigePoints.challenges.challenge1.entered = false;
    playerStatsCalculated.points.gain.ChallengeDivisor = 1;
    playerStatsCalculated.prestigePoints.gain.ChallengeDivisor = 1;
    clearInterval(challengeChecker);
    if (
      player.stats.superPrestigePoints.challenges.challenge1.completed != true
    ) {
      document.getElementById(
        "superPrestigeChallenge1EnterExitText"
      ).innerText = "Enter Challenge";
      document
        .getElementById("superPrestigeChallenge1EnterExit")
        .addEventListener("click", EnterSuperPrestigeChallenge1);
    }
  };

  const EnterSuperPrestigeChallenge2 = () => {
    player.stats.superPrestigePoints.challenges.challenge2.entered = true;
    playerStatsCalculated.points.gain.ChallengeRoot = 2;
    playerStatsCalculated.prestigePoints.gain.ChallengeRoot = 2;
    challengeChecker = setInterval(
      CheckForSuperPrestigeChallenge2Completion,
      1000
    );
    document.getElementById("superPrestigeChallenge2EnterExitText").innerText =
      "Exit Challenge";
    document
      .getElementById("superPrestigeChallenge2EnterExit")
      .addEventListener("click", ExitSuperPrestigeChallenge2);
    ResetPrestigeLayer();
  };

  const CheckForSuperPrestigeChallenge2Completion = () => {
    if (player.stats.prestigePoints.current >= 1e10) {
      player.stats.superPrestigePoints.challenges.challenge2.completed = true;
      ExitSuperPrestigeChallenge2();
      AddNotification(
        "Challenge complete",
        "SP Challenge 2",
        "notificationSuperPrestigeMilestone"
      );
    }
  };

  const ExitSuperPrestigeChallenge2 = () => {
    player.stats.superPrestigePoints.challenges.challenge2.entered = false;
    playerStatsCalculated.points.gain.ChallengeRoot = 1;
    playerStatsCalculated.prestigePoints.gain.ChallengeRoot = 1;
    clearInterval(challengeChecker);
    if (
      player.stats.superPrestigePoints.challenges.challenge2.completed != true
    ) {
      document.getElementById(
        "superPrestigeChallenge2EnterExitText"
      ).innerText = "Enter Challenge";
      document
        .getElementById("superPrestigeChallenge2EnterExit")
        .addEventListener("click", EnterSuperPrestigeChallenge2);
    }
  };
  //#endregion
  Load();
});
