var HO2 = E((KO2) => {
    Object.defineProperty(KO2, "__esModule", {
        value: !0
    });
    KO2.createLogLevelDiagLogger = void 0;
    var EP = tO1();

    function Oo4(A, B) {
        if (A < EP.DiagLogLevel.NONE) A = EP.DiagLogLevel.NONE;
        else if (A > EP.DiagLogLevel.ALL) A = EP.DiagLogLevel.ALL;
        B = B || {};

        function Q(Z, D) {
            let G = B[Z];
            if (typeof G === "function" && A >= D) return G.bind(B);
            return function() {}
        }
        return {
            error: Q("error", EP.DiagLogLevel.ERROR),
            warn: Q("warn", EP.DiagLogLevel.WARN),
            info: Q("info", EP.DiagLogLevel.INFO),
            debug: Q("debug", EP.DiagLogLevel.DEBUG),
            verbose: Q("verbose", EP.DiagLogLevel.VERBOSE)
        }
    }
    KO2.createLogLevelDiagLogger = Oo4
});