var ox0 = E((rx0) => {
    Object.defineProperty(rx0, "__esModule", {
        value: !0
    });
    var ax0 = ["fatal", "error", "warning", "log", "info", "debug"];

    function V99(A) {
        return sx0(A)
    }

    function sx0(A) {
        return A === "warn" ? "warning" : ax0.includes(A) ? A : "log"
    }
    rx0.severityFromString = V99;
    rx0.severityLevelFromString = sx0;
    rx0.validSeverityLevels = ax0
});