var AB1 = E((Bu0) => {
    Object.defineProperty(Bu0, "__esModule", {
        value: !0
    });
    var e21 = uK(),
        ZV9 = () => {
            let A = e21.WINDOW.performance.timing,
                B = e21.WINDOW.performance.navigation.type,
                Q = {
                    entryType: "navigation",
                    startTime: 0,
                    type: B == 2 ? "back_forward" : B === 1 ? "reload" : "navigate"
                };
            for (let Z in A)
                if (Z !== "navigationStart" && Z !== "toJSON") Q[Z] = Math.max(A[Z] - A.navigationStart, 0);
            return Q
        },
        DV9 = () => {
            if (e21.WINDOW.__WEB_VITALS_POLYFILL__) return e21.WINDOW.performance && (performance.getEntriesByType && performance.getEntriesByType("navigation")[0] || ZV9());
            else return e21.WINDOW.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0]
        };
    Bu0.getNavigationEntry = DV9
});