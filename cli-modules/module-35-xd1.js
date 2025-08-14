var xd1 = E((Wx0) => {
    Object.defineProperty(Wx0, "__esModule", {
        value: !0
    });
    var Yx0 = pH();
    rq();
    tU();
    var U29 = _W(),
        w29 = _d1(),
        FJ1 = YO(),
        O21 = U29.GLOBAL_OBJ,
        GJ1;

    function $29(A) {
        FJ1.addHandler("history", A), FJ1.maybeInstrument("history", q29)
    }

    function q29() {
        if (!w29.supportsHistory()) return;
        let A = O21.onpopstate;
        O21.onpopstate = function(...Q) {
            let Z = O21.location.href,
                D = GJ1;
            GJ1 = Z;
            let G = {
                from: D,
                to: Z
            };
            if (FJ1.triggerHandlers("history", G), A) try {
                return A.apply(this, Q)
            } catch (F) {}
        };

        function B(Q) {
            return function(...Z) {
                let D = Z.length > 2 ? Z[2] : void 0;
                if (D) {
                    let G = GJ1,
                        F = String(D);
                    GJ1 = F;
                    let I = {
                        from: G,
                        to: F
                    };
                    FJ1.triggerHandlers("history", I)
                }
                return Q.apply(this, Z)
            }
        }
        Yx0.fill(O21.history, "pushState", B), Yx0.fill(O21.history, "replaceState", B)
    }
    Wx0.addHistoryInstrumentationHandler = $29
});