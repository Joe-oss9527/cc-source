var gg2 = E((fg2) => {
    Object.defineProperty(fg2, "__esModule", {
        value: !0
    });
    fg2.isUrlIgnored = fg2.urlMatches = void 0;

    function bg2(A, B) {
        if (typeof B === "string") return A === B;
        else return !!A.match(B)
    }
    fg2.urlMatches = bg2;

    function OZ6(A, B) {
        if (!B) return !1;
        for (let Q of B)
            if (bg2(A, Q)) return !0;
        return !1
    }
    fg2.isUrlIgnored = OZ6
});