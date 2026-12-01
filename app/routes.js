const govukPrototypeKit = require('govuk-prototype-kit');
const router = govukPrototypeKit.requests.setupRouter();

const config = require('./config.js');

const knownRouteVersions = ['exam-results', 'round4-mvp', 'round5-local', 'round6-rebrand'];

// The kit still renders any version's views when ROUTE_VERSION pins a single
// router. Set the layout version from the URL so header, footer and body
// class follow the page being viewed.
router.use((req, res, next) => {
    if (!res.locals.routeVersion) {
        const segment = (req.path.split('/').filter(Boolean)[0] || '');
        if (knownRouteVersions.includes(segment)) {
            res.locals.routeVersion = segment;
        }
    }
    next();
});

if (config.RouteVersion && !knownRouteVersions.includes(config.RouteVersion)) {
    throw new Error(`Unknown ROUTE_VERSION: ${config.RouteVersion}`);
}

// ROUTE_VERSION chooses the default/root experience, not which journey URLs
// are available. Keep every journey's routes mounted for direct access.
knownRouteVersions.forEach((routeVersion) => {
    router.use(`/${routeVersion}`, require(`./views/${routeVersion}/routing`)());
});

module.exports = router;