var Od1 = E((Dx0) => {
    Object.defineProperty(Dx0, "__esModule", {
        value: !0
    });
    var Z29 = pH(),
        D29 = Md1(),
        Bx0 = _W(),
        R21 = YO();

    function G29(A) {
        R21.addHandler("fetch", A), R21.maybeInstrument("fetch", F29)
    }

    function F29() {
        if (!D29.supportsNativeFetch()) return;
        Z29.fill(Bx0.GLOBAL_OBJ, "fetch", function(A) {
            return function(...B) {
                let {
                    method: Q,
                    url: Z
                } = Zx0(B), D = {
                    args: B,
                    fetchData: {
                        method: Q,
                        url: Z
                    },
                    startTimestamp: Date.now()
                };
                return R21.triggerHandlers("fetch", {
                    ...D
                }), A.apply(Bx0.GLOBAL_OBJ, B).then((G) => {
                    let F = {
                        ...D,
                        endTimestamp: Date.now(),
                        response: G
                    };
                    return R21.triggerHandlers("fetch", F), G
                }, (G) => {
                    let F = {
                        ...D,
                        endTimestamp: Date.now(),
                        error: G
                    };
                    throw R21.triggerHandlers("fetch", F), G
                })
            }
        })
    }

    function Rd1(A, B) {
        return !!A && typeof A === "object" && !!A[B]
    }

    function Qx0(A) {
        if (typeof A === "string") return A;
        if (!A) return "";
        if (Rd1(A, "url")) return A.url;
        if (A.toString) return A.toString();
        return ""
    }

    function Zx0(A) {
        if (A.length === 0) return {
            method: "GET",
            url: ""
        };
        if (A.length === 2) {
            let [Q, Z] = A;
            return {
                url: Qx0(Q),
                method: Rd1(Z, "method") ? String(Z.method).toUpperCase() : "GET"
            }
        }
        let B = A[0];
        return {
            url: Qx0(B),
            method: Rd1(B, "method") ? String(B.method).toUpperCase() : "GET"
        }
    }
    Dx0.addFetchInstrumentationHandler = G29;
    Dx0.parseFetchArgs = Zx0
});