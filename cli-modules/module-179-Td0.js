var Td0 = E((Od0) => {
    Object.defineProperty(Od0, "__esModule", {
        value: !0
    });

    function gE9(A, B, Q) {
        let Z = 0,
            D = 5,
            G = 0;
        return setInterval(() => {
            if (G === 0) {
                if (Z > A) {
                    if (D *= 2, Q(D), D > 86400) D = 86400;
                    G = D
                }
            } else if (G -= 1, G === 0) B();
            Z = 0
        }, 1000).unref(), () => {
            Z += 1
        }
    }

    function xl1(A) {
        return A !== void 0 && (A.length === 0 || A === "?" || A === "<anonymous>")
    }

    function uE9(A, B) {
        return A === B || xl1(A) && xl1(B)
    }

    function Rd0(A) {
        if (A === void 0) return;
        return A.slice(-10).reduce((B, Q) => `${B},${Q.function},${Q.lineno},${Q.colno}`, "")
    }

    function mE9(A, B) {
        if (B === void 0) return;
        return Rd0(A(B, 1))
    }
    Od0.createRateLimiter = gE9;
    Od0.functionNamesMatch = uE9;
    Od0.hashFrames = Rd0;
    Od0.hashFromStack = mE9;
    Od0.isAnonymous = xl1
});