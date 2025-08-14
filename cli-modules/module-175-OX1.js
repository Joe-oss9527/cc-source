var OX1 = E((Hd0) => {
    var {
        _optionalChain: jl1
    } = EA();
    Object.defineProperty(Hd0, "__esModule", {
        value: !0
    });
    var IE9 = W1("fs"),
        Xd0 = jQ(),
        Vd0 = EA(),
        RX1 = new Vd0.LRUMap(100),
        YE9 = 7,
        Kd0 = "ContextLines";

    function WE9(A) {
        return new Promise((B, Q) => {
            IE9.readFile(A, "utf8", (Z, D) => {
                if (Z) Q(Z);
                else B(D)
            })
        })
    }
    var JE9 = (A = {}) => {
            let B = A.frameContextLines !== void 0 ? A.frameContextLines : YE9;
            return {
                name: Kd0,
                setupOnce() {},
                processEvent(Q) {
                    return VE9(Q, B)
                }
            }
        },
        Cd0 = Xd0.defineIntegration(JE9),
        XE9 = Xd0.convertIntegrationFnToClass(Kd0, Cd0);
    async function VE9(A, B) {
        let Q = {},
            Z = [];
        if (B > 0 && jl1([A, "access", (D) => D.exception, "optionalAccess", (D) => D.values]))
            for (let D of A.exception.values) {
                if (!jl1([D, "access", (G) => G.stacktrace, "optionalAccess", (G) => G.frames])) continue;
                for (let G = D.stacktrace.frames.length - 1; G >= 0; G--) {
                    let F = D.stacktrace.frames[G];
                    if (F.filename && !Q[F.filename] && !RX1.get(F.filename)) Z.push(CE9(F.filename)), Q[F.filename] = 1
                }
            }
        if (Z.length > 0) await Promise.all(Z);
        if (B > 0 && jl1([A, "access", (D) => D.exception, "optionalAccess", (D) => D.values])) {
            for (let D of A.exception.values)
                if (D.stacktrace && D.stacktrace.frames) await KE9(D.stacktrace.frames, B)
        }
        return A
    }

    function KE9(A, B) {
        for (let Q of A)
            if (Q.filename && Q.context_line === void 0) {
                let Z = RX1.get(Q.filename);
                if (Z) try {
                    Vd0.addContextToFrame(Z, Q, B)
                } catch (D) {}
            }
    }
    async function CE9(A) {
        let B = RX1.get(A);
        if (B === null) return null;
        if (B !== void 0) return B;
        let Q = null;
        try {
            Q = (await WE9(A)).split(`
`)
        } catch (Z) {}
        return RX1.set(A, Q), Q
    }
    Hd0.ContextLines = XE9;
    Hd0.contextLinesIntegration = Cd0
});