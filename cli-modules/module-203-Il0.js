var Il0 = E((Fl0) => {
    Object.defineProperty(Fl0, "__esModule", {
        value: !0
    });
    var Al0 = jQ(),
        Yq9 = EA(),
        Wq9 = KB1(),
        Bl0 = "Dedupe",
        Jq9 = () => {
            let A;
            return {
                name: Bl0,
                setupOnce() {},
                processEvent(B) {
                    if (B.type) return B;
                    try {
                        if (Zl0(B, A)) return Wq9.DEBUG_BUILD && Yq9.logger.warn("Event dropped due to being a duplicate of previously captured event."), null
                    } catch (Q) {}
                    return A = B
                }
            }
        },
        Ql0 = Al0.defineIntegration(Jq9),
        Xq9 = Al0.convertIntegrationFnToClass(Bl0, Ql0);

    function Zl0(A, B) {
        if (!B) return !1;
        if (Vq9(A, B)) return !0;
        if (Kq9(A, B)) return !0;
        return !1
    }

    function Vq9(A, B) {
        let Q = A.message,
            Z = B.message;
        if (!Q && !Z) return !1;
        if (Q && !Z || !Q && Z) return !1;
        if (Q !== Z) return !1;
        if (!Gl0(A, B)) return !1;
        if (!Dl0(A, B)) return !1;
        return !0
    }

    function Kq9(A, B) {
        let Q = tc0(B),
            Z = tc0(A);
        if (!Q || !Z) return !1;
        if (Q.type !== Z.type || Q.value !== Z.value) return !1;
        if (!Gl0(A, B)) return !1;
        if (!Dl0(A, B)) return !1;
        return !0
    }

    function Dl0(A, B) {
        let Q = ec0(A),
            Z = ec0(B);
        if (!Q && !Z) return !0;
        if (Q && !Z || !Q && Z) return !1;
        if (Q = Q, Z = Z, Z.length !== Q.length) return !1;
        for (let D = 0; D < Z.length; D++) {
            let G = Z[D],
                F = Q[D];
            if (G.filename !== F.filename || G.lineno !== F.lineno || G.colno !== F.colno || G.function !== F.function) return !1
        }
        return !0
    }

    function Gl0(A, B) {
        let Q = A.fingerprint,
            Z = B.fingerprint;
        if (!Q && !Z) return !0;
        if (Q && !Z || !Q && Z) return !1;
        Q = Q, Z = Z;
        try {
            return Q.join("") === Z.join("")
        } catch (D) {
            return !1
        }
    }

    function tc0(A) {
        return A.exception && A.exception.values && A.exception.values[0]
    }

    function ec0(A) {
        let B = A.exception;
        if (B) try {
            return B.values[0].stacktrace.frames
        } catch (Q) {
            return
        }
        return
    }
    Fl0.Dedupe = Xq9;
    Fl0._shouldDropEvent = Zl0;
    Fl0.dedupeIntegration = Ql0
});