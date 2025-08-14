var vd1 = E((Xx0) => {
    Object.defineProperty(Xx0, "__esModule", {
        value: !0
    });
    var YJ1 = lH(),
        IJ1 = pH(),
        L29 = _W(),
        WJ1 = YO(),
        M29 = L29.GLOBAL_OBJ,
        T21 = "__sentry_xhr_v3__";

    function R29(A) {
        WJ1.addHandler("xhr", A), WJ1.maybeInstrument("xhr", Jx0)
    }

    function Jx0() {
        if (!M29.XMLHttpRequest) return;
        let A = XMLHttpRequest.prototype;
        IJ1.fill(A, "open", function(B) {
            return function(...Q) {
                let Z = Date.now(),
                    D = YJ1.isString(Q[0]) ? Q[0].toUpperCase() : void 0,
                    G = O29(Q[1]);
                if (!D || !G) return B.apply(this, Q);
                if (this[T21] = {
                        method: D,
                        url: G,
                        request_headers: {}
                    }, D === "POST" && G.match(/sentry_key/)) this.__sentry_own_request__ = !0;
                let F = () => {
                    let I = this[T21];
                    if (!I) return;
                    if (this.readyState === 4) {
                        try {
                            I.status_code = this.status
                        } catch (W) {}
                        let Y = {
                            args: [D, G],
                            endTimestamp: Date.now(),
                            startTimestamp: Z,
                            xhr: this
                        };
                        WJ1.triggerHandlers("xhr", Y)
                    }
                };
                if ("onreadystatechange" in this && typeof this.onreadystatechange === "function") IJ1.fill(this, "onreadystatechange", function(I) {
                    return function(...Y) {
                        return F(), I.apply(this, Y)
                    }
                });
                else this.addEventListener("readystatechange", F);
                return IJ1.fill(this, "setRequestHeader", function(I) {
                    return function(...Y) {
                        let [W, J] = Y, X = this[T21];
                        if (X && YJ1.isString(W) && YJ1.isString(J)) X.request_headers[W.toLowerCase()] = J;
                        return I.apply(this, Y)
                    }
                }), B.apply(this, Q)
            }
        }), IJ1.fill(A, "send", function(B) {
            return function(...Q) {
                let Z = this[T21];
                if (!Z) return B.apply(this, Q);
                if (Q[0] !== void 0) Z.body = Q[0];
                let D = {
                    args: [Z.method, Z.url],
                    startTimestamp: Date.now(),
                    xhr: this
                };
                return WJ1.triggerHandlers("xhr", D), B.apply(this, Q)
            }
        })
    }

    function O29(A) {
        if (YJ1.isString(A)) return A;
        try {
            return A.toString()
        } catch (B) {}
        return
    }
    Xx0.SENTRY_XHR_DATA_KEY = T21;
    Xx0.addXhrInstrumentationHandler = R29;
    Xx0.instrumentXHR = Jx0
});