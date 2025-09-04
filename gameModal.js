const teamsData = {
  "FaZe Clan": {
    info: "FaZe Clan is a professional eSports organization known for CS:GO and Fortnite.",
    links: [
      { name: "Official Site", url: "https://www.fazeclan.com/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/FaZe_Clan" }
    ]
  },
  "Team Liquid": {
    info: "Team Liquid is a top-tier eSports organization with a strong presence in multiple games.",
    links: [
      { name: "Official Site", url: "https://www.teamliquid.com/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Team_Liquid" }
    ]
  },
  "NaVi": {
    info: "Natus Vincere (NaVi) is famous for CS:GO and Dota 2 victories worldwide.",
    links: [
      { name: "Official Site", url: "https://navi.gg/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Natus_Vincere" }
    ]
  },
  "G2 Esports": {
    info: "G2 Esports competes in many games and is known for League of Legends and CS:GO.",
    links: [
      { name: "Official Site", url: "https://g2esports.com/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/G2_Esports" }
    ]
  },
  "Cloud9": {
    info: "Cloud9 is a renowned North American eSports organization with multiple championships.",
    links: [
      { name: "Official Site", url: "https://cloud9.gg/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Cloud9_(esports)" }
    ]
  }
};

function showTeamInfo(team) {
  const modal = document.getElementById("teamModal");
  const teamName = document.getElementById("teamName");
  const teamInfo = document.getElementById("teamInfo");
  const teamLinks = document.getElementById("teamLinks");

  teamName.textContent = team;
  teamInfo.textContent = teamsData[team].info;

  // إنشاء روابط
  teamLinks.innerHTML = "";
  teamsData[team].links.forEach(link => {
    const a = document.createElement("a");
    a.href = link.url;
    a.target = "_blank";
    a.textContent = link.name;
    teamLinks.appendChild(a);
  });

  modal.style.display = "block";
}

function closeModal() {
  document.getElementById("teamModal").style.display = "none";
}

// إغلاق عند الضغط خارج النافذة
window.onclick = function(event) {
  const modal = document.getElementById("teamModal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
};




// بيانات الألعاب
const gamesData = {
  "Fortnite": {
    info: "A fast-paced Battle Royale developed by Epic Games with unique building mechanics.",
    release: "2017",
    developer: "Epic Games",
    platforms: "PC, PlayStation, Xbox, Switch, Mobile",
    links: [
      { name: "Official Site", url: "https://www.epicgames.com/fortnite" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Fortnite" }
    ]
  },
  "Call of Duty": {
    info: "A first-person shooter franchise featuring war campaigns and online multiplayer.",
    release: "2003 (first title)",
    developer: "Infinity Ward / Treyarch / Activision",
    platforms: "PC, PlayStation, Xbox",
    links: [
      { name: "Official Site", url: "https://www.callofduty.com/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Call_of_Duty" }
    ]
  },
  "GTA V": {
    info: "An open-world action-adventure game set in Los Santos with story and online modes.",
    release: "2013",
    developer: "Rockstar Games",
    platforms: "PC, PlayStation, Xbox",
    links: [
      { name: "Official Site", url: "https://www.rockstargames.com/V/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Grand_Theft_Auto_V" }
    ]
  },
  "Minecraft": {
    info: "A sandbox game about creativity, exploration, and survival in blocky worlds.",
    release: "2011",
    developer: "Mojang Studios",
    platforms: "PC, PlayStation, Xbox, Switch, Mobile",
    links: [
      { name: "Official Site", url: "https://www.minecraft.net/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Minecraft" }
    ]
  },
  "League of Legends": {
    info: "A multiplayer online battle arena (MOBA) where teams of champions fight to destroy the enemy nexus.",
    release: "2009",
    developer: "Riot Games",
    platforms: "PC",
    links: [
      { name: "Official Site", url: "https://www.leagueoflegends.com/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/League_of_Legends" }
    ]
  },
  "PUBG": {
    info: "A battle royale game where 100 players fight to be the last one standing.",
    release: "2017",
    developer: "PUBG Studios / Krafton",
    platforms: "PC, PlayStation, Xbox, Mobile",
    links: [
      { name: "Official Site", url: "https://pubg.com/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/PUBG:_Battlegrounds" }
    ]
  },
  "Valorant": {
    info: "A tactical first-person shooter combining precise gunplay and hero abilities.",
    release: "2020",
    developer: "Riot Games",
    platforms: "PC",
    links: [
      { name: "Official Site", url: "https://playvalorant.com/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Valorant" }
    ]
  },
  "Dota 2": {
    info: "A multiplayer online battle arena game where two teams of 5 heroes battle to destroy the enemy base.",
    release: "2013",
    developer: "Valve Corporation",
    platforms: "PC",
    links: [
      { name: "Official Site", url: "https://www.dota2.com/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Dota_2" }
    ]
  },
  "Apex Legends": {
    info: "A free-to-play battle royale hero shooter set in the Titanfall universe.",
    release: "2019",
    developer: "Respawn Entertainment",
    platforms: "PC, PlayStation, Xbox, Switch",
    links: [
      { name: "Official Site", url: "https://www.ea.com/games/apex-legends" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Apex_Legends" }
    ]
  },
  "CS:GO": {
    info: "A tactical first-person shooter where two teams (Terrorists and Counter-Terrorists) face off.",
    release: "2012",
    developer: "Valve & Hidden Path Entertainment",
    platforms: "PC",
    links: [
      { name: "Official Site", url: "https://blog.counter-strike.net/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Counter-Strike:_Global_Offensive" }
    ]
  }
};

// إنشاء المودال
const gameModal = document.createElement("div");
gameModal.id = "gameModal";
gameModal.style.display = "none";
gameModal.innerHTML = `
  <div id="gameModalContent">
    <span id="gameCloseBtn">&times;</span>
    <h2 id="gameTitle"></h2>
    <p id="gameInfo"></p>
    <p><strong>Release:</strong> <span id="gameRelease"></span></p>
    <p><strong>Developer:</strong> <span id="gameDeveloper"></span></p>
    <p><strong>Platforms:</strong> <span id="gamePlatforms"></span></p>
    <div id="gameLinks"></div>
  </div>
`;
document.body.appendChild(gameModal);

// CSS للمودال (inline عشان يشتغل مباشرة)
const style = document.createElement("style");
style.innerHTML = `
  #gameModal {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.85);
    display: flex; justify-content: center; align-items: center;
    z-index: 2000;
  }
  #gameModalContent {
    background: #1f1c2b;
    color: #fff;
    padding: 25px;
    border-radius: 12px;
    width: 90%; max-width: 600px;
    text-align: center;
    animation: fadeIn 0.4s ease;
  }
  #gameCloseBtn {
    float: right;
    font-size: 24px;
    cursor: pointer;
    color: #00b4d8;
  }
  #gameLinks a {
    display: inline-block;
    margin: 8px;
    color: #00b4d8;
    text-decoration: none;
  }
  #gameLinks a:hover {
    text-decoration: underline;
    color: #90e0ef;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }
`;
document.head.appendChild(style);

// فتح المودال عند الضغط على البطاقة
document.querySelectorAll("#games .card").forEach(card => {
  card.addEventListener("click", () => {
    const gameName = card.querySelector("h3").textContent.trim();
    if (gamesData[gameName]) {
      const g = gamesData[gameName];
      document.getElementById("gameTitle").textContent = gameName;
      document.getElementById("gameInfo").textContent = g.info;
      document.getElementById("gameRelease").textContent = g.release;
      document.getElementById("gameDeveloper").textContent = g.developer;
      document.getElementById("gamePlatforms").textContent = g.platforms;

      const linksDiv = document.getElementById("gameLinks");
      linksDiv.innerHTML = "";
      g.links.forEach(link => {
        const a = document.createElement("a");
        a.href = link.url;
        a.textContent = link.name;
        a.target = "_blank";
        linksDiv.appendChild(a);
      });

      gameModal.style.display = "flex";
    }
  });
});

// إغلاق المودال
document.getElementById("gameCloseBtn").onclick = () => gameModal.style.display = "none";
window.onclick = (e) => { if (e.target === gameModal) gameModal.style.display = "none"; };
