const routes = ["home", "products", "cart"];

export function initRouter() {

    function navigate() {
        const currentRoute = location.hash.replace("#", "") || "home";

        const activeRoute = routes.includes(currentRoute)
            ? currentRoute
            : "home";

        routes.forEach(route => {
            const section = document.getElementById(route);

            if (section) {
                section.hidden = route !== activeRoute;
            }
        });
    }

    window.addEventListener("hashchange", navigate);

    navigate();
}