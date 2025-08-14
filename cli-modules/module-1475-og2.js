var og2 = E((sg2) => {
    Object.defineProperty(sg2, "__esModule", {
        value: !0
    });
    sg2.diagLogLevelFromString = void 0;
    var $P = JQ(),
        ag2 = {
            ALL: $P.DiagLogLevel.ALL,
            VERBOSE: $P.DiagLogLevel.VERBOSE,
            DEBUG: $P.DiagLogLevel.DEBUG,
            INFO: $P.DiagLogLevel.INFO,
            WARN: $P.DiagLogLevel.WARN,
            ERROR: $P.DiagLogLevel.ERROR,
            NONE: $P.DiagLogLevel.NONE
        };

    function SZ6(A) {
        if (A == null) return;
        let B = ag2[A.toUpperCase()];
        if (B == null) return $P.diag.warn(`Unknown log level "${A}", expected one of ${Object.keys(ag2)}, using default`), $P.DiagLogLevel.INFO;
        return B
    }
    sg2.diagLogLevelFromString = SZ6
});