var _d1 = E((Ix0) => {
    Object.defineProperty(Ix0, "__esModule", {
        value: !0
    });
    var H29 = _W(),
        DJ1 = H29.getGlobalObject();

    function z29() {
        let A = DJ1.chrome,
            B = A && A.app && A.app.runtime,
            Q = "history" in DJ1 && !!DJ1.history.pushState && !!DJ1.history.replaceState;
        return !B && Q
    }
    Ix0.supportsHistory = z29
});