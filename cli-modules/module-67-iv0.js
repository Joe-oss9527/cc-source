var iv0 = E((pv0) => {
    Object.defineProperty(pv0, "__esModule", {
        value: !0
    });

    function F49(A) {
        return A.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d")
    }
    pv0.escapeStringForRegex = F49
});