(async function () {
    const jsonPath = "../data/portfolio.json";
    const list = document.getElementById("portfolio-list");

    if (!list) {
        return;
    }

    function createElement(tag, className, text) {
        const element = document.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (typeof text === "string") {
            element.textContent = text;
        }
        return element;
    }

    function createLink(linkData, className) {
        const link = document.createElement("a");
        link.className = className;
        link.href = linkData.href;
        link.textContent = linkData.label;

        if (linkData.external !== false) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }

        if (linkData.download) {
            link.setAttribute("download", "");
        }

        return link;
    }

    function renderProject(project) {
        const card = createElement("article", "projects1");
        const cardContent = createElement("div", "project-content");
        const primaryLinkData = project.primaryLink || project.links?.[0];

        if (primaryLinkData) {
            const primaryLink = createLink(primaryLinkData, "project-cover-link");
            primaryLink.setAttribute("aria-label", `${project.title} öffnen`);
            card.appendChild(primaryLink);
        }

        if (project.icon) {
            const icon = document.createElement("img");
            icon.src = project.icon;
            icon.alt = project.iconAlt || `${project.title} Logo`;
            icon.className = "project-icon";
            cardContent.appendChild(icon);
        }

        cardContent.appendChild(createElement("h3", "", project.title));
        cardContent.appendChild(createElement("p", "", project.description));

        if (Array.isArray(project.tech) && project.tech.length > 0) {
            const techList = createElement("div", "project-tech");
            project.tech.forEach((techItem) => {
                techList.appendChild(createElement("span", "tech-badge", techItem));
            });
            cardContent.appendChild(techList);
        }

        if (Array.isArray(project.links) && project.links.length > 0) {
            const actions = createElement("div", "project-links");
            project.links.forEach((linkData) => {
                actions.appendChild(createLink(linkData, "project-action"));
            });
            cardContent.appendChild(actions);
        }

        card.appendChild(cardContent);
        return card;
    }

    try {
        const response = await fetch(jsonPath, { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`Portfolio-Daten konnten nicht geladen werden: ${response.status}`);
        }

        const data = await response.json();
        const projects = Array.isArray(data.projects) ? data.projects : [];

        list.innerHTML = "";

        if (projects.length === 0) {
            list.appendChild(createElement("p", "portfolio-empty", "Noch keine Projekte eingetragen."));
            return;
        }

        projects.forEach((project) => {
            if (project && project.title && project.description) {
                list.appendChild(renderProject(project));
            }
        });
    } catch (error) {
        console.error(error);
        list.innerHTML = "";
        list.appendChild(createElement("p", "portfolio-empty", "Portfolio-Einträge konnten gerade nicht geladen werden."));
    }
})();
