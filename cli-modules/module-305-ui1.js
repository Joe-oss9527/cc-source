var ui1 = E((RO) => {
    var Ok9 = RO && RO.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(RO, "__esModule", {
        value: !0
    });
    RO.ErrorBoundary = RO.EXCEPTION_ENDPOINT = void 0;
    var Tk9 = hW(),
        Pk9 = rV1(),
        Sk9 = aB1();
    RO.EXCEPTION_ENDPOINT = "https://statsigapi.net/v1/sdk_exception";
    var kr0 = "[Statsig] UnknownError";
    class _r0 {
        constructor(A, B, Q, Z) {
            this._sdkKey = A, this._options = B, this._emitter = Q, this._lastSeenError = Z, this._seen = new Set
        }
        wrap(A) {
            try {
                let B = A;
                yk9(B).forEach((Q) => {
                    let Z = B[Q];
                    if ("$EB" in Z) return;
                    B[Q] = (...D) => {
                        return this._capture(Q, () => Z.apply(A, D))
                    }, B[Q].$EB = !0
                })
            } catch (B) {
                this._onError("eb:wrap", B)
            }
        }
        logError(A, B) {
            this._onError(A, B)
        }
        getLastSeenErrorAndReset() {
            let A = this._lastSeenError;
            return this._lastSeenError = void 0, A !== null && A !== void 0 ? A : null
        }
        attachErrorIfNoneExists(A) {
            if (this._lastSeenError) return;
            this._lastSeenError = yr0(A)
        }
        _capture(A, B) {
            try {
                let Q = B();
                if (Q && Q instanceof Promise) return Q.catch((Z) => this._onError(A, Z));
                return Q
            } catch (Q) {
                return this._onError(A, Q), null
            }
        }
        _onError(A, B) {
            try {
                Tk9.Log.warn(`Caught error in ${A}`, {
                    error: B
                }), (() => Ok9(this, void 0, void 0, function*() {
                    var Z, D, G, F, I, Y, W;
                    let J = B ? B : Error(kr0),
                        X = J instanceof Error,
                        V = X ? J.name : "No Name",
                        K = yr0(J);
                    if (this._lastSeenError = K, this._seen.has(V)) return;
                    if (this._seen.add(V), (D = (Z = this._options) === null || Z === void 0 ? void 0 : Z.networkConfig) === null || D === void 0 ? void 0 : D.preventAllNetworkTraffic) {
                        (G = this._emitter) === null || G === void 0 || G.call(this, {
                            name: "error",
                            error: B,
                            tag: A
                        });
                        return
                    }
                    let C = Pk9.SDKType._get(this._sdkKey),
                        H = Sk9.StatsigMetadataProvider.get(),
                        z = X ? J.stack : jk9(J),
                        $ = JSON.stringify(Object.assign({
                            tag: A,
                            exception: V,
                            info: z
                        }, Object.assign(Object.assign({}, H), {
                            sdkType: C
                        })));
                    yield((Y = (I = (F = this._options) === null || F === void 0 ? void 0 : F.networkConfig) === null || I === void 0 ? void 0 : I.networkOverrideFunc) !== null && Y !== void 0 ? Y : fetch)(RO.EXCEPTION_ENDPOINT, {
                        method: "POST",
                        headers: {
                            "STATSIG-API-KEY": this._sdkKey,
                            "STATSIG-SDK-TYPE": String(C),
                            "STATSIG-SDK-VERSION": String(H.sdkVersion),
                            "Content-Type": "application/json"
                        },
                        body: $
                    }), (W = this._emitter) === null || W === void 0 || W.call(this, {
                        name: "error",
                        error: B,
                        tag: A
                    })
                }))().then(() => {}).catch(() => {})
            } catch (Q) {}
        }
    }
    RO.ErrorBoundary = _r0;

    function yr0(A) {
        if (A instanceof Error) return A;
        else if (typeof A === "string") return new Error(A);
        else return new Error("An unknown error occurred.")
    }

    function jk9(A) {
        try {
            return JSON.stringify(A)
        } catch (B) {
            return kr0
        }
    }

    function yk9(A) {
        let B = new Set,
            Q = Object.getPrototypeOf(A);
        while (Q && Q !== Object.prototype) Object.getOwnPropertyNames(Q).filter((Z) => typeof(Q === null || Q === void 0 ? void 0 : Q[Z]) === "function").forEach((Z) => B.add(Z)), Q = Object.getPrototypeOf(Q);
        return Array.from(B)
    }
});