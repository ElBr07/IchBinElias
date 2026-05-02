/*
    DasBinIch - Game Logic
    Handles gamification features like points, achievements, challenges, and shop interactions.
*/

const achievements = {
  first_visit: {
    points: 10,
    description: "Willkommen! Du hast die Seite zum ersten Mal besucht.",
  },
  first_click: {
    points: 5,
    description: "Ein Klick fuer dich, ein grosser Klick fuer die Menschheit.",
  },
  clicks_10: { points: 10, description: "10 Klicks! Du kommst in Fahrt." },
  clicks_20: { points: 10, description: "20 Klicks! Weiter so." },
  clicks_30: { points: 10, description: "30 Klicks! Ein echter Klicker." },
  clicks_40: { points: 10, description: "40 Klicks! Nicht aufhoeren." },
  clicks_50: {
    points: 25,
    description: "50 Klicks! Die Haelfte ist geschafft.",
  },
  clicks_60: { points: 15, description: "60 Klicks. Der Finger glueht." },
  clicks_70: { points: 15, description: "70 Klicks. Fast wie ein Pro." },
  clicks_80: { points: 15, description: "80 Klicks. Endspurt." },
  clicks_90: { points: 15, description: "90 Klicks! Fast da." },
  clicks_100: { points: 50, description: "100 Klicks! Klick-Meister!" },
  clicks_150: { points: 75, description: "150 Klicks! Unglaublich!" },
  clicks_200: { points: 100, description: "200 Klicks! Legendaer!" },
  clicked_skills: {
    points: 20,
    description: "Du hast deine Skills gezeigt und die Skills-Seite besucht.",
  },
  scrolled_skills_bottom: {
    points: 30,
    description: "Tiefgang bewiesen und Skills bis zum Ende gescannt.",
  },
  clicked_about: {
    points: 15,
    description: "Neugierig? Du hast die About-Seite besucht.",
  },
  clicked_portfolio: {
    points: 20,
    description: "Du hast dir mein Portfolio angesehen.",
  },
  clicked_contact: { points: 15, description: "Kontaktaufnahme gestartet!" },
  visited_shop: { points: 10, description: "Einmal im Shop umgeschaut." },
  checked_impressum: {
    points: 25,
    description: "Gruendlichkeit wird belohnt! Impressum gelesen.",
  },
  found_secret_area: {
    points: 50,
    description: "Du hast den geheimen Bereich gefunden! Respekt.",
  },
  theme_activated: {
    points: 20,
    description: "Neuer Anstrich! Du hast ein Theme aktiviert.",
  },
  first_project_open: {
    points: 25,
    description: "Projekt gestartet! Dein Portfolio wird erkundet.",
  },
  first_purchase: {
    points: 20,
    description: "Erster Kauf erledigt. Der Shop lebt!",
  },
};

const challengeDefinitions = {
  welcome_tour: {
    title: "Welcome Tour",
    description: "Besuche drei verschiedene Bereiche deiner Website.",
    goal: 3,
    reward: 40,
    progress: (state) => state.stats.visitedPages.length,
  },
  click_sprint: {
    title: "Click Sprint",
    description: "Erreiche 25 Klicks im Spielmodus.",
    goal: 25,
    reward: 35,
    progress: (state) => state.clickCount,
  },
  skills_deep_dive: {
    title: "Skills Deep Dive",
    description: "Scrolle die Skills-Seite einmal komplett bis unten.",
    goal: 1,
    reward: 55,
    progress: (state) =>
      state.achievements.includes("scrolled_skills_bottom") ? 1 : 0,
  },
  project_hunter: {
    title: "Project Hunter",
    description: "Oeffne mindestens ein Projekt aus deinem Portfolio.",
    goal: 1,
    reward: 60,
    progress: (state) => state.stats.projectOpens,
  },
  style_upgrade: {
    title: "Style Upgrade",
    description: "Aktiviere ein Theme aus dem Shop.",
    goal: 1,
    reward: 75,
    progress: (state) => state.stats.themeActivations,
  },
  collector: {
    title: "Collector",
    description: "Kaufe drei Shop-Items und baue dir dein Setup.",
    goal: 3,
    reward: 120,
    progress: (state) => state.stats.purchasesCount,
  },
  alles_gelesen: {
    title: "Alles gelesen",
    description: "Besuche auch das Impressum und nimm wirklich alles mit.",
    goal: 1,
    reward: 45,
    progress: (state) =>
      state.stats.visitedPages.includes("impressum") ? 1 : 0,
  },
};

const themeColorOptions = {
  theme_dark: [
    {
      id: "violet",
      label: "Violett",
      accent: "#9400d3",
      accentSecondary: "#4b0082",
      bgStart: "#1a001a",
      bgEnd: "#000000",
    },
    {
      id: "emerald",
      label: "Smaragd",
      accent: "#10b981",
      accentSecondary: "#065f46",
      bgStart: "#02140f",
      bgEnd: "#000000",
    },
    {
      id: "crimson",
      label: "Crimson",
      accent: "#ef4444",
      accentSecondary: "#7f1d1d",
      bgStart: "#190304",
      bgEnd: "#000000",
    },
  ],
  theme_neon: [
    {
      id: "pink",
      label: "Pink",
      accent: "#ff00ff",
      accentSecondary: "#ff7af6",
    },
    {
      id: "cyan",
      label: "Cyan",
      accent: "#00e5ff",
      accentSecondary: "#67f7ff",
    },
    {
      id: "lime",
      label: "Lime",
      accent: "#b7ff00",
      accentSecondary: "#e5ff7a",
    },
  ],
};

const game = {
  state: {
    playMode: true,
    points: 0,
    clickCount: 0,
    achievements: [],
    purchasedItems: [],
    activeItems: [],
    claimedChallenges: [],
    themeColorChoices: {
      theme_dark: "violet",
      theme_neon: "pink",
    },
    stats: {
      visitedPages: [],
      projectOpens: 0,
      purchasesCount: 0,
      themeActivations: 0,
    },
  },
  autoclickerInterval: null,
  toggleableItems: ["theme_dark", "theme_neon", "mouse_trail"],
  trailDots: [],
  trailMouse: { x: 0, y: 0 },
  trailAnimationRunning: false,
  mouseTrackingBound: false,
  challengeActionBound: false,
  themeOptionActionBound: false,

  init() {
    const savedState = localStorage.getItem("gameState");
    if (savedState) {
      this.state = JSON.parse(savedState);
      this.normalizeState();
    } else {
      this.normalizeState();
      this.addPoints("first_visit");
      this.save();
    }

    document.addEventListener("DOMContentLoaded", () => {
      this.recordCurrentPageVisit();
      this.applyActiveEffects();
      this.updatePointsDisplay();
      this.setupAchievements();
      this.setupChallengeActions();
      this.renderChallenges();
      this.updateChallengeOverviewVisibility();

      if (document.body.id === "shop-page") {
        this.updateShop();
        const reactivateContainer = document.getElementById(
          "reactivate-game-mode-container",
        );
        if (reactivateContainer && !this.state.playMode) {
          reactivateContainer.style.display = "block";
          const reactivateBtn = document.getElementById(
            "reactivate-game-mode-btn",
          );
          if (reactivateBtn) {
            reactivateBtn.addEventListener("click", () =>
              this.setPlayMode(true),
            );
          }
        }
      }
    });
  },

  normalizeState() {
    if (!Array.isArray(this.state.achievements)) this.state.achievements = [];
    if (!Array.isArray(this.state.purchasedItems)) this.state.purchasedItems = [];
    if (!Array.isArray(this.state.activeItems)) this.state.activeItems = [];
    if (!Array.isArray(this.state.claimedChallenges)) {
      this.state.claimedChallenges = [];
    }
    if (!this.state.themeColorChoices || typeof this.state.themeColorChoices !== "object") {
      this.state.themeColorChoices = {};
    }
    if (!this.state.themeColorChoices.theme_dark) {
      this.state.themeColorChoices.theme_dark = "violet";
    }
    if (!this.state.themeColorChoices.theme_neon) {
      this.state.themeColorChoices.theme_neon = "pink";
    }
    if (!this.state.stats || typeof this.state.stats !== "object") {
      this.state.stats = {};
    }
    if (!Array.isArray(this.state.stats.visitedPages)) {
      this.state.stats.visitedPages = [];
    }
    if (typeof this.state.stats.projectOpens !== "number") {
      this.state.stats.projectOpens = 0;
    }
    if (typeof this.state.stats.purchasesCount !== "number") {
      this.state.stats.purchasesCount = this.state.purchasedItems.length;
    }
    if (typeof this.state.stats.themeActivations !== "number") {
      this.state.stats.themeActivations = 0;
    }
    if (typeof this.state.clickCount !== "number") this.state.clickCount = 0;
    if (typeof this.state.points !== "number") this.state.points = 0;
    if (typeof this.state.playMode !== "boolean") this.state.playMode = true;
    this.state.activeItems = [...new Set(this.state.activeItems)];
    this.normalizeActiveThemes();
  },

  save() {
    localStorage.setItem("gameState", JSON.stringify(this.state));
  },

  hasItemAccess(itemId) {
    return !this.state.playMode || this.hasPurchased(itemId);
  },

  addPoints(achievementId, repeatable = false) {
    const achievement = achievements[achievementId];
    if (!achievement) return false;

    if (!this.hasAchievement(achievementId) || repeatable) {
      this.state.points += achievement.points;
      this.unlockAchievement(achievementId);

      if (!repeatable) {
        this.showNotification(
          `+${achievement.points} Punkte: ${achievement.description}`,
        );
      }

      this.save();
      this.updatePointsDisplay();
      this.renderChallenges();
      return true;
    }
    return false;
  },

  grantReward(points, message) {
    this.state.points += points;
    this.save();
    this.updatePointsDisplay();
    this.renderChallenges();
    this.showNotification(`+${points} Punkte: ${message}`);
  },

  spendPoints(amount) {
    if (this.state.points >= amount) {
      this.state.points -= amount;
      this.save();
      this.updatePointsDisplay();
      return true;
    }
    return false;
  },

  unlockAchievement(achievementId) {
    if (!this.hasAchievement(achievementId)) {
      this.state.achievements.push(achievementId);
    }
  },

  hasAchievement(achievementId) {
    return this.state.achievements.includes(achievementId);
  },

  hasPurchased(itemId) {
    return this.state.purchasedItems.includes(itemId);
  },

  isItemActive(itemId) {
    return this.state.activeItems.includes(itemId);
  },

  getActiveThemeId() {
    const activeTheme = [...this.state.activeItems]
      .reverse()
      .find((itemId) => itemId.startsWith("theme_"));
    return activeTheme || null;
  },

  normalizeActiveThemes() {
    const activeThemeId = this.getActiveThemeId();
    this.state.activeItems = this.state.activeItems.filter((itemId) => {
      if (!itemId.startsWith("theme_")) return true;
      return itemId === activeThemeId;
    });
  },

  getCurrentPageKey() {
    const path = window.location.pathname;
    if (path.endsWith("/") || path.endsWith("/index.html")) return "home";
    if (path.includes("about.html")) return "about";
    if (path.includes("skills.html")) return "skills";
    if (path.includes("portfolio.html")) return "portfolio";
    if (path.includes("contact.html")) return "contact";
    if (path.includes("shop.html")) return "shop";
    if (path.includes("secret.html")) return "secret";
    if (path.includes("impressum.html")) return "impressum";
    return "other";
  },

  recordCurrentPageVisit() {
    const pageKey = this.getCurrentPageKey();
    if (
      pageKey !== "other" &&
      !this.state.stats.visitedPages.includes(pageKey)
    ) {
      this.state.stats.visitedPages.push(pageKey);
      this.save();
    }

    const visitAchievementMap = {
      about: "clicked_about",
      skills: "clicked_skills",
      portfolio: "clicked_portfolio",
      contact: "clicked_contact",
      shop: "visited_shop",
      secret: "found_secret_area",
      impressum: "checked_impressum",
    };

    const achievementId = visitAchievementMap[pageKey];
    if (achievementId) {
      this.addPoints(achievementId);
    } else {
      this.renderChallenges();
    }
  },

  incrementStat(statKey, amount = 1) {
    if (typeof this.state.stats[statKey] !== "number") {
      this.state.stats[statKey] = 0;
    }
    this.state.stats[statKey] += amount;
    this.save();
    this.renderChallenges();
  },

  buyItem(itemId, cost) {
    if (this.hasPurchased(itemId) || !this.state.playMode) return false;

    if (this.spendPoints(cost)) {
      this.state.purchasedItems.push(itemId);
      this.incrementStat("purchasesCount");
      this.save();

      if (this.state.stats.purchasesCount === 1) {
        this.addPoints("first_purchase");
      }

      if (this.toggleableItems.includes(itemId)) {
        this.activateItem(itemId);
      } else {
        this.applyActiveEffects();
        this.updateShop();
      }

      this.updateChallengeOverviewVisibility();
      this.showNotification("Item gekauft und freigeschaltet.");
      return true;
    }
    return false;
  },

  activateItem(itemId) {
    if (!this.hasItemAccess(itemId) || this.isItemActive(itemId)) return;

    if (itemId.startsWith("theme_")) {
      this.state.activeItems = this.state.activeItems.filter(
        (item) => !item.startsWith("theme_"),
      );
      this.incrementStat("themeActivations");
      this.addPoints("theme_activated");
    }

    this.state.activeItems.push(itemId);
    this.normalizeActiveThemes();
    this.save();
    this.applyActiveEffects();
    if (document.body.id === "shop-page") this.updateShop();
  },

  deactivateItem(itemId) {
    if (itemId.startsWith("theme_") && this.getActiveThemeId() !== itemId) return;
    if (!itemId.startsWith("theme_") && !this.isItemActive(itemId)) return;
    this.state.activeItems = this.state.activeItems.filter(
      (item) => item !== itemId,
    );
    this.normalizeActiveThemes();
    this.save();
    this.applyActiveEffects();
    if (document.body.id === "shop-page") this.updateShop();
  },

  setThemeColor(themeId, colorId) {
    const options = themeColorOptions[themeId];
    if (!options || !this.hasItemAccess(themeId)) return;

    const colorExists = options.some((option) => option.id === colorId);
    if (!colorExists) return;

    this.state.themeColorChoices[themeId] = colorId;
    this.save();
    this.applyActiveEffects();
    if (document.body.id === "shop-page") this.updateShop();
  },

  claimChallenge(challengeId) {
    const challenge = challengeDefinitions[challengeId];
    if (!challenge) return;
    if (this.state.claimedChallenges.includes(challengeId)) return;

    const progress = this.getChallengeProgress(challengeId);
    if (progress < challenge.goal) return;

    this.state.claimedChallenges.push(challengeId);
    this.grantReward(challenge.reward, `${challenge.title} abgeschlossen.`);
  },

  getChallengeProgress(challengeId) {
    const challenge = challengeDefinitions[challengeId];
    if (!challenge) return 0;
    return Math.min(challenge.progress(this.state), challenge.goal);
  },

  setPlayMode(enabled) {
    this.state.playMode = enabled;
    this.save();
    window.location.reload();
  },

  updatePointsDisplay() {
    document
      .querySelectorAll(".player-points")
      .forEach((d) => (d.textContent = this.state.points));
  },

  setupAchievements() {
    document.body.addEventListener("click", () => {
      this.state.clickCount += 1;
      this.addPoints("first_click");

      const clicks = this.state.clickCount;
      if (clicks <= 200 && clicks % 10 === 0) {
        this.addPoints(`clicks_${clicks}`);
      } else {
        this.save();
        this.renderChallenges();
      }
    });

    document.body.addEventListener("click", (event) => {
      const projectLink = event.target.closest(
        ".project-action, .project-cover-link",
      );
      if (projectLink) {
        this.incrementStat("projectOpens");
        this.addPoints("first_project_open");
      }
    });

    if (window.location.pathname.includes("skills.html")) {
      const handleScroll = () => {
        const scrollPosition = window.scrollY + window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        if (scrollPosition >= documentHeight - 50) {
          if (this.addPoints("scrolled_skills_bottom")) {
            window.removeEventListener("scroll", handleScroll);
          }
        }
      };
      window.addEventListener("scroll", handleScroll, { passive: true });
    }
  },

  setupChallengeActions() {
    if (this.challengeActionBound) return;
    document.body.addEventListener("click", (event) => {
      const button = event.target.closest("[data-claim-challenge]");
      if (!button) return;
      this.claimChallenge(button.dataset.claimChallenge);
    });
    this.challengeActionBound = true;
  },

  setupThemeOptionActions() {
    if (this.themeOptionActionBound) return;
    document.body.addEventListener("click", (event) => {
      const button = event.target.closest("[data-theme-color]");
      if (!button) return;

      this.setThemeColor(button.dataset.themeId, button.dataset.themeColor);
    });
    this.themeOptionActionBound = true;
  },

  renderChallenges() {
    document.querySelectorAll("[data-challenge-board]").forEach((board) => {
      board.innerHTML = "";

      Object.entries(challengeDefinitions).forEach(([challengeId, challenge]) => {
        const progress = this.getChallengeProgress(challengeId);
        const claimed = this.state.claimedChallenges.includes(challengeId);
        const completed = progress >= challenge.goal;

        const card = document.createElement("article");
        card.className = "challenge-card";
        if (completed) card.classList.add("completed");
        if (claimed) card.classList.add("claimed");

        const header = document.createElement("div");
        header.className = "challenge-card-header";
        header.innerHTML = `
          <div>
            <h3>${challenge.title}</h3>
            <p>${challenge.description}</p>
          </div>
          <span class="challenge-reward">${challenge.reward} XP</span>
        `;

        const progressBlock = document.createElement("div");
        progressBlock.className = "challenge-progress-block";
        progressBlock.innerHTML = `
          <div class="challenge-progress-meta">
            <span>Fortschritt</span>
            <span>${progress}/${challenge.goal}</span>
          </div>
          <div class="challenge-progress-bar">
            <span style="width:${(progress / challenge.goal) * 100}%"></span>
          </div>
        `;

        const action = document.createElement("div");
        action.className = "challenge-action-row";

        if (claimed) {
          action.innerHTML =
            '<span class="challenge-state-tag">Belohnung eingesammelt</span>';
        } else if (completed) {
          const button = document.createElement("button");
          button.className = "btn-shop";
          button.type = "button";
          button.dataset.claimChallenge = challengeId;
          button.textContent = "Belohnung holen";
          action.appendChild(button);
        } else {
          action.innerHTML =
            '<span class="challenge-state-tag muted">Noch in Arbeit</span>';
        }

        card.appendChild(header);
        card.appendChild(progressBlock);
        card.appendChild(action);
        board.appendChild(card);
      });
    });
  },

  updateChallengeOverviewVisibility() {
    const unlocked = this.hasItemAccess("challenge_overview");
    document.querySelectorAll("[data-challenge-overview-panel]").forEach((panel) => {
      panel.hidden = !unlocked;
    });
    document.querySelectorAll("[data-challenge-overview-locked]").forEach((panel) => {
      panel.hidden = unlocked;
    });
  },

  updateShop() {
    this.updateChallengeOverviewVisibility();
    this.setupThemeOptionActions();
    this.normalizeActiveThemes();
    const activeThemeId = this.getActiveThemeId();

    document.querySelectorAll(".shop-item-card").forEach((item) => {
      const cost = parseInt(item.dataset.cost, 10);
      const itemId = item.dataset.itemId;
      const priceEl = item.querySelector(".item-price");
      const button = item.querySelector(".btn-shop");
      const accessible = this.hasItemAccess(itemId);
      const purchased = this.hasPurchased(itemId);
      const active = itemId.startsWith("theme_")
        ? activeThemeId === itemId
        : this.isItemActive(itemId);

      item.classList.remove("purchased", "cannot-afford", "active");
      button.disabled = false;
      this.renderThemeColorOptions(item, itemId, accessible);

      if (accessible) {
        if (purchased || !this.state.playMode) {
          item.classList.add("purchased");
        }

        if (this.toggleableItems.includes(itemId)) {
          item.classList.toggle("active", active);
          priceEl.textContent = this.state.playMode
            ? "Gekauft"
            : "Im freien Modus verfuegbar";

          if (active) {
            button.textContent = "Abwaehlen";
            button.onclick = () => this.deactivateItem(itemId);
          } else {
            button.textContent = "Aktivieren";
            button.onclick = () => this.activateItem(itemId);
          }
        } else if (itemId === "secret_area") {
          priceEl.textContent = this.state.playMode
            ? "Gekauft"
            : "Im freien Modus verfuegbar";
          button.textContent = "Betreten";
          button.onclick = () => (window.location.href = "secret.html");
        } else if (itemId === "challenge_overview") {
          priceEl.textContent = this.state.playMode
            ? "Gekauft"
            : "Im freien Modus verfuegbar";
          button.textContent = "Freigeschaltet";
          button.disabled = true;
        } else {
          priceEl.textContent = this.state.playMode
            ? "Gekauft"
            : "Im freien Modus verfuegbar";
          button.textContent = "Aktiv";
          button.disabled = true;
        }
      } else {
        priceEl.textContent = `Kosten: ${cost} Punkte`;
        button.textContent = "Kaufen";
        button.onclick = () => this.buyItem(itemId, cost);
        if (cost > this.state.points) {
          item.classList.add("cannot-afford");
          button.disabled = true;
        }
      }
    });
  },

  renderThemeColorOptions(item, itemId, accessible) {
    const existing = item.querySelector(".theme-color-picker");
    if (existing) existing.remove();

    const options = themeColorOptions[itemId];
    if (!options || !accessible) return;

    const picker = document.createElement("div");
    picker.className = "theme-color-picker";

    const label = document.createElement("span");
    label.className = "theme-color-picker-label";
    label.textContent = "Farbe";
    picker.appendChild(label);

    const choices = document.createElement("div");
    choices.className = "theme-color-options";

    const selectedColor = this.state.themeColorChoices[itemId];
    options.forEach((option) => {
      const choice = document.createElement("button");
      choice.type = "button";
      choice.className = "theme-color-option";
      if (selectedColor === option.id) {
        choice.classList.add("selected");
      }
      choice.dataset.themeId = itemId;
      choice.dataset.themeColor = option.id;
      choice.setAttribute("aria-label", `${option.label} auswaehlen`);
      choice.title = option.label;
      choice.style.setProperty("--swatch-main", option.accent);
      choice.style.setProperty(
        "--swatch-secondary",
        option.accentSecondary || option.accent,
      );
      choices.appendChild(choice);
    });

    picker.appendChild(choices);
    const buyArea = item.querySelector(".item-buy-area");
    item.insertBefore(picker, buyArea);
  },

  applyActiveEffects() {
    this.normalizeActiveThemes();
    document.body.classList.remove("theme-dark", "theme-neon");
    document.body.style.removeProperty("--theme-accent");
    document.body.style.removeProperty("--theme-accent-secondary");
    document.body.style.removeProperty("--theme-bg-start");
    document.body.style.removeProperty("--theme-bg-end");

    const activeThemeId = this.getActiveThemeId();
    const darkActive =
      this.hasItemAccess("theme_dark") && activeThemeId === "theme_dark";
    const neonActive =
      this.hasItemAccess("theme_neon") && activeThemeId === "theme_neon";

    if (darkActive) {
      const selectedDark =
        themeColorOptions.theme_dark.find(
          (option) =>
            option.id === this.state.themeColorChoices.theme_dark,
        ) || themeColorOptions.theme_dark[0];
      document.body.style.setProperty("--theme-accent", selectedDark.accent);
      document.body.style.setProperty(
        "--theme-accent-secondary",
        selectedDark.accentSecondary,
      );
      document.body.style.setProperty("--theme-bg-start", selectedDark.bgStart);
      document.body.style.setProperty("--theme-bg-end", selectedDark.bgEnd);
      document.body.classList.add("theme-dark");
    } else if (neonActive) {
      const selectedNeon =
        themeColorOptions.theme_neon.find(
          (option) =>
            option.id === this.state.themeColorChoices.theme_neon,
        ) || themeColorOptions.theme_neon[0];
      document.body.style.setProperty("--theme-accent", selectedNeon.accent);
      document.body.style.setProperty(
        "--theme-accent-secondary",
        selectedNeon.accentSecondary,
      );
      document.body.classList.add("theme-neon");
    }

    if (this.hasItemAccess("autoclicker") && !this.autoclickerInterval) {
      this.autoclickerInterval = setInterval(() => {
        this.state.points += 1;
        this.save();
        this.updatePointsDisplay();
      }, 3000);
    }

    if (!this.hasItemAccess("autoclicker") && this.autoclickerInterval) {
      clearInterval(this.autoclickerInterval);
      this.autoclickerInterval = null;
    }

    const secretLinkExists = document.querySelector('a[href$="secret.html"]');
    if (this.hasItemAccess("secret_area") && !secretLinkExists) {
      const path =
        window.location.pathname.endsWith("index.html") ||
        window.location.pathname.endsWith("/")
          ? "pages/secret.html"
          : "secret.html";
      const secretLink = `<li><a href="${path}" class="nav-link">SECRET</a></li>`;
      document
        .querySelectorAll(".nav-links.desktop, .nav-links.mobile")
        .forEach((nav) => nav.insertAdjacentHTML("beforeend", secretLink));
    }

    this.initMouseTrail();
  },

  initMouseTrail() {
    const containerId = "mouse-trail-container";
    let container = document.getElementById(containerId);
    const trailActive =
      this.hasItemAccess("mouse_trail") && this.isItemActive("mouse_trail");

    if (trailActive && !container) {
      container = document.createElement("div");
      container.id = containerId;
      document.body.appendChild(container);

      this.trailDots = [];
      for (let i = 0; i < 12; i++) {
        const dot = document.createElement("div");
        dot.className = "mouse-trail-dot";
        container.appendChild(dot);
        this.trailDots.push({ el: dot, x: 0, y: 0 });
      }
    }

    if (!this.mouseTrackingBound) {
      document.addEventListener("mousemove", (e) => {
        this.trailMouse.x = e.clientX;
        this.trailMouse.y = e.clientY;
      });
      this.mouseTrackingBound = true;
    }

    if (trailActive) {
      if (container) container.style.display = "block";

      if (!this.trailAnimationRunning) {
        this.trailAnimationRunning = true;
        const animate = () => {
          const stillActive =
            this.hasItemAccess("mouse_trail") && this.isItemActive("mouse_trail");

          if (!stillActive) {
            this.trailAnimationRunning = false;
            if (container) container.style.display = "none";
            return;
          }

          let targetX = this.trailMouse.x;
          let targetY = this.trailMouse.y;

          this.trailDots.forEach((dot, index) => {
            dot.x += (targetX - dot.x) * 0.4;
            dot.y += (targetY - dot.y) * 0.4;
            dot.el.style.transform = `translate(${dot.x}px, ${dot.y}px) scale(${1 - index / 15})`;
            dot.el.style.opacity = 1 - index / 12;
            targetX = dot.x;
            targetY = dot.y;
          });

          requestAnimationFrame(animate);
        };
        animate();
      }
    } else if (container) {
      container.style.display = "none";
    }
  },

  showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "game-notification";
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  },

  resetGame() {
    if (this.autoclickerInterval) {
      clearInterval(this.autoclickerInterval);
      this.autoclickerInterval = null;
    }
    localStorage.removeItem("gameState");
    window.location.reload();
  },
};

game.init();
