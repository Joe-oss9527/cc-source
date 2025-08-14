var Ih = E((ms0) => {
    Object.defineProperty(ms0, "__esModule", {
        value: !0
    });
    ms0._getCurrentPageUrlSafe = ms0._addDocumentEventListenerSafe = ms0._addWindowEventListenerSafe = ms0._isServerEnv = ms0._getDocumentSafe = ms0._getWindowSafe = void 0;
    var Oy9 = () => {
        return typeof window !== "undefined" ? window : null
    };
    ms0._getWindowSafe = Oy9;
    var Ty9 = () => {
        var A;
        let B = ms0._getWindowSafe();
        return (A = B === null || B === void 0 ? void 0 : B.document) !== null && A !== void 0 ? A : null
    };
    ms0._getDocumentSafe = Ty9;
    var Py9 = () => {
        if (ms0._getDocumentSafe() !== null) return !1;
        let A = typeof process !== "undefined" && process.versions != null && process.versions.node != null;
        return typeof EdgeRuntime === "string" || A
    };
    ms0._isServerEnv = Py9;
    var Sy9 = (A, B) => {
        let Q = ms0._getWindowSafe();
        if (typeof(Q === null || Q === void 0 ? void 0 : Q.addEventListener) === "function") Q.addEventListener(A, B)
    };
    ms0._addWindowEventListenerSafe = Sy9;
    var jy9 = (A, B) => {
        let Q = ms0._getDocumentSafe();
        if (typeof(Q === null || Q === void 0 ? void 0 : Q.addEventListener) === "function") Q.addEventListener(A, B)
    };
    ms0._addDocumentEventListenerSafe = jy9;
    var yy9 = () => {
        var A;
        try {
            return (A = ms0._getWindowSafe()) === null || A === void 0 ? void 0 : A.location.href.split(/[?#]/)[0]
        } catch (B) {
            return
        }
    };
    ms0._getCurrentPageUrlSafe = yy9
});