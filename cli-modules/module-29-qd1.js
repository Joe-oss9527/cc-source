var qd1 = E((e_0) => {
    Object.defineProperty(e_0, "__esModule", {
        value: !0
    });
    var yA9 = M21(),
        AJ1 = pH(),
        kA9 = _W(),
        Ud1 = YO(),
        Ml = kA9.GLOBAL_OBJ,
        _A9 = 1000,
        r_0, wd1, $d1;

    function xA9(A) {
        Ud1.addHandler("dom", A), Ud1.maybeInstrument("dom", t_0)
    }

    function t_0() {
        if (!Ml.document) return;
        let A = Ud1.triggerHandlers.bind(null, "dom"),
            B = o_0(A, !0);
        Ml.document.addEventListener("click", B, !1), Ml.document.addEventListener("keypress", B, !1), ["EventTarget", "Node"].forEach((Q) => {
            let Z = Ml[Q] && Ml[Q].prototype;
            if (!Z || !Z.hasOwnProperty || !Z.hasOwnProperty("addEventListener")) return;
            AJ1.fill(Z, "addEventListener", function(D) {
                return function(G, F, I) {
                    if (G === "click" || G == "keypress") try {
                        let Y = this,
                            W = Y.__sentry_instrumentation_handlers__ = Y.__sentry_instrumentation_handlers__ || {},
                            J = W[G] = W[G] || {
                                refCount: 0
                            };
                        if (!J.handler) {
                            let X = o_0(A);
                            J.handler = X, D.call(this, G, X, I)
                        }
                        J.refCount++
                    } catch (Y) {}
                    return D.call(this, G, F, I)
                }
            }), AJ1.fill(Z, "removeEventListener", function(D) {
                return function(G, F, I) {
                    if (G === "click" || G == "keypress") try {
                        let Y = this,
                            W = Y.__sentry_instrumentation_handlers__ || {},
                            J = W[G];
                        if (J) {
                            if (J.refCount--, J.refCount <= 0) D.call(this, G, J.handler, I), J.handler = void 0, delete W[G];
                            if (Object.keys(W).length === 0) delete Y.__sentry_instrumentation_handlers__
                        }
                    } catch (Y) {}
                    return D.call(this, G, F, I)
                }
            })
        })
    }

    function vA9(A) {
        if (A.type !== wd1) return !1;
        try {
            if (!A.target || A.target._sentryId !== $d1) return !1
        } catch (B) {}
        return !0
    }

    function bA9(A, B) {
        if (A !== "keypress") return !1;
        if (!B || !B.tagName) return !0;
        if (B.tagName === "INPUT" || B.tagName === "TEXTAREA" || B.isContentEditable) return !1;
        return !0
    }

    function o_0(A, B = !1) {
        return (Q) => {
            if (!Q || Q._sentryCaptured) return;
            let Z = fA9(Q);
            if (bA9(Q.type, Z)) return;
            if (AJ1.addNonEnumerableProperty(Q, "_sentryCaptured", !0), Z && !Z._sentryId) AJ1.addNonEnumerableProperty(Z, "_sentryId", yA9.uuid4());
            let D = Q.type === "keypress" ? "input" : Q.type;
            if (!vA9(Q)) A({
                event: Q,
                name: D,
                global: B
            }), wd1 = Q.type, $d1 = Z ? Z._sentryId : void 0;
            clearTimeout(r_0), r_0 = Ml.setTimeout(() => {
                $d1 = void 0, wd1 = void 0
            }, _A9)
        }
    }

    function fA9(A) {
        try {
            return A.target
        } catch (B) {
            return null
        }
    }
    e_0.addClickKeypressInstrumentationHandler = xA9;
    e_0.instrumentDOM = t_0
});