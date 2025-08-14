var zo0 = E((Pp) => {
    var Tp = Pp && Pp.__awaiter || function(A, B, Q, Z) {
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
    Object.defineProperty(Pp, "__esModule", {
        value: !0
    });
    Pp.NetworkCore = void 0;
    Fh();
    var Yo0 = Fh(),
        ni1 = yV1(),
        Wh = hW(),
        Iw = lB1(),
        D_9 = sr0(),
        G_9 = li1(),
        Xo0 = rV1(),
        F_9 = Ih(),
        Vo0 = tV1(),
        I_9 = iV1(),
        Y_9 = ii1(),
        Ko0 = aB1(),
        W_9 = dV1(),
        J_9 = 1e4,
        X_9 = 500,
        V_9 = 30000,
        K_9 = 1000,
        Co0 = 50,
        C_9 = Co0 / K_9,
        H_9 = new Set([408, 500, 502, 503, 504, 522, 524, 599]);
    class Ho0 {
        constructor(A, B) {
            if (this._emitter = B, this._errorBoundary = null, this._timeout = J_9, this._netConfig = {}, this._options = {}, this._leakyBucket = {}, this._lastUsedInitUrl = null, A) this._options = A;
            if (this._options.networkConfig) this._netConfig = this._options.networkConfig;
            if (this._netConfig.networkTimeoutMs) this._timeout = this._netConfig.networkTimeoutMs;
            this._fallbackResolver = new D_9.NetworkFallbackResolver(this._options)
        }
        setErrorBoundary(A) {
            this._errorBoundary = A, this._errorBoundary.wrap(this), this._errorBoundary.wrap(this._fallbackResolver), this._fallbackResolver.setErrorBoundary(A)
        }
        isBeaconSupported() {
            return typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function"
        }
        getLastUsedInitUrlAndReset() {
            let A = this._lastUsedInitUrl;
            return this._lastUsedInitUrl = null, A
        }
        beacon(A) {
            return Tp(this, void 0, void 0, function*() {
                if (!Wo0(A)) return !1;
                let B = this._getInternalRequestArgs("POST", A);
                yield this._tryToCompressBody(B);
                let Q = yield this._getPopulatedURL(B), Z = navigator;
                return Z.sendBeacon.bind(Z)(Q, B.body)
            })
        }
        post(A) {
            return Tp(this, void 0, void 0, function*() {
                let B = this._getInternalRequestArgs("POST", A);
                return this._tryEncodeBody(B), yield this._tryToCompressBody(B), this._sendRequest(B)
            })
        }
        get(A) {
            let B = this._getInternalRequestArgs("GET", A);
            return this._sendRequest(B)
        }
        _sendRequest(A) {
            var B, Q, Z, D;
            return Tp(this, void 0, void 0, function*() {
                if (!Wo0(A)) return null;
                if (this._netConfig.preventAllNetworkTraffic) return null;
                let {
                    method: G,
                    body: F,
                    retries: I,
                    attempt: Y
                } = A, W = A.urlConfig.endpoint;
                if (this._isRateLimited(W)) return Wh.Log.warn(`Request to ${W} was blocked because you are making requests too frequently.`), null;
                let J = Y !== null && Y !== void 0 ? Y : 1,
                    X = typeof AbortController !== "undefined" ? new AbortController : null,
                    V = setTimeout(() => {
                        X === null || X === void 0 || X.abort(`Timeout of ${this._timeout}ms expired.`)
                    }, this._timeout),
                    K = yield this._getPopulatedURL(A), C = null, H = W_9._isUnloading();
                try {
                    let z = {
                        method: G,
                        body: F,
                        headers: Object.assign({}, A.headers),
                        signal: X === null || X === void 0 ? void 0 : X.signal,
                        priority: A.priority,
                        keepalive: H
                    };
                    w_9(A, J);
                    let $ = this._leakyBucket[W];
                    if ($) $.lastRequestTime = Date.now(), this._leakyBucket[W] = $;
                    if (C = yield((B = this._netConfig.networkOverrideFunc) !== null && B !== void 0 ? B : fetch)(K, z), clearTimeout(V), !C.ok) {
                        let R = yield C.text().catch(() => "No Text"), O = new Error(`NetworkError: ${K} ${R}`);
                        throw O.name = "NetworkError", O
                    }
                    let N = yield C.text();
                    return Jo0(A, C, J, N), this._fallbackResolver.tryBumpExpiryTime(A.sdkKey, A.urlConfig), {
                        body: N,
                        code: C.status
                    }
                } catch (z) {
                    let $ = E_9(X, z),
                        L = U_9(X);
                    if (Jo0(A, C, J, "", z), yield this._fallbackResolver.tryFetchUpdatedFallbackInfo(A.sdkKey, A.urlConfig, $, L)) A.fallbackUrl = this._fallbackResolver.getActiveFallbackUrl(A.sdkKey, A.urlConfig);
                    if (!I || J > I || !H_9.has((Q = C === null || C === void 0 ? void 0 : C.status) !== null && Q !== void 0 ? Q : 500)) {
                        (Z = this._emitter) === null || Z === void 0 || Z.call(this, {
                            name: "error",
                            error: z,
                            tag: Y_9.ErrorTag.NetworkError,
                            requestArgs: A
                        });
                        let R = `A networking error occurred during ${G} request to ${K}.`;
                        return Wh.Log.error(R, $, z), (D = this._errorBoundary) === null || D === void 0 || D.attachErrorIfNoneExists(R), null
                    }
                    return yield $_9(J), this._sendRequest(Object.assign(Object.assign({}, A), {
                        retries: I,
                        attempt: J + 1
                    }))
                }
            })
        }
        _isRateLimited(A) {
            var B;
            let Q = Date.now(),
                Z = (B = this._leakyBucket[A]) !== null && B !== void 0 ? B : {
                    count: 0,
                    lastRequestTime: Q
                },
                D = Q - Z.lastRequestTime,
                G = Math.floor(D * C_9);
            if (Z.count = Math.max(0, Z.count - G), Z.count >= Co0) return !0;
            return Z.count += 1, Z.lastRequestTime = Q, this._leakyBucket[A] = Z, !1
        }
        _getPopulatedURL(A) {
            var B;
            return Tp(this, void 0, void 0, function*() {
                let Q = (B = A.fallbackUrl) !== null && B !== void 0 ? B : A.urlConfig.getUrl();
                if (A.urlConfig.endpoint === Iw.Endpoint._initialize || A.urlConfig.endpoint === Iw.Endpoint._download_config_specs) this._lastUsedInitUrl = Q;
                let Z = Object.assign({
                        [Iw.NetworkParam.SdkKey]: A.sdkKey,
                        [Iw.NetworkParam.SdkType]: Xo0.SDKType._get(A.sdkKey),
                        [Iw.NetworkParam.SdkVersion]: Ko0.SDK_VERSION,
                        [Iw.NetworkParam.Time]: String(Date.now()),
                        [Iw.NetworkParam.SessionID]: Vo0.SessionID.get(A.sdkKey)
                    }, A.params),
                    D = Object.keys(Z).map((G) => {
                        return `${encodeURIComponent(G)}=${encodeURIComponent(Z[G])}`
                    }).join("&");
                return `${Q}${D?`?${D}`:""}`
            })
        }
        _tryEncodeBody(A) {
            var B;
            let Q = F_9._getWindowSafe(),
                Z = A.body;
            if (!A.isStatsigEncodable || this._options.disableStatsigEncoding || typeof Z !== "string" || Yo0._getStatsigGlobalFlag("no-encode") != null || !(Q === null || Q === void 0 ? void 0 : Q.btoa)) return;
            try {
                A.body = Q.btoa(Z).split("").reverse().join(""), A.params = Object.assign(Object.assign({}, (B = A.params) !== null && B !== void 0 ? B : {}), {
                    [Iw.NetworkParam.StatsigEncoded]: "1"
                })
            } catch (D) {
                Wh.Log.warn(`Request encoding failed for ${A.urlConfig.getUrl()}`, D)
            }
        }
        _tryToCompressBody(A) {
            var B;
            return Tp(this, void 0, void 0, function*() {
                let Q = A.body;
                if (!A.isCompressable || this._options.disableCompression || typeof Q !== "string" || G_9.SDKFlags.get(A.sdkKey, "enable_log_event_compression") !== !0 || Yo0._getStatsigGlobalFlag("no-compress") != null || typeof CompressionStream === "undefined" || typeof TextEncoder === "undefined") return;
                try {
                    let Z = new TextEncoder().encode(Q),
                        D = new CompressionStream("gzip"),
                        G = D.writable.getWriter();
                    G.write(Z).catch(Wh.Log.error), G.close().catch(Wh.Log.error);
                    let F = D.readable.getReader(),
                        I = [],
                        Y;
                    while (!(Y = yield F.read()).done) I.push(Y.value);
                    let W = I.reduce((V, K) => V + K.length, 0),
                        J = new Uint8Array(W),
                        X = 0;
                    for (let V of I) J.set(V, X), X += V.length;
                    A.body = J, A.params = Object.assign(Object.assign({}, (B = A.params) !== null && B !== void 0 ? B : {}), {
                        [Iw.NetworkParam.IsGzipped]: "1"
                    })
                } catch (Z) {
                    Wh.Log.warn(`Request compression failed for ${A.urlConfig.getUrl()}`, Z)
                }
            })
        }
        _getInternalRequestArgs(A, B) {
            let Q = this._fallbackResolver.getActiveFallbackUrl(B.sdkKey, B.urlConfig),
                Z = Object.assign(Object.assign({}, B), {
                    method: A,
                    fallbackUrl: Q
                });
            if ("data" in B) z_9(Z, B.data);
            return Z
        }
    }
    Pp.NetworkCore = Ho0;
    var Wo0 = (A) => {
            if (!A.sdkKey) return Wh.Log.warn("Unable to make request without an SDK key"), !1;
            return !0
        },
        z_9 = (A, B) => {
            let {
                sdkKey: Q,
                fallbackUrl: Z
            } = A, D = I_9.StableID.get(Q), G = Vo0.SessionID.get(Q), F = Xo0.SDKType._get(Q);
            A.body = JSON.stringify(Object.assign(Object.assign({}, B), {
                statsigMetadata: Object.assign(Object.assign({}, Ko0.StatsigMetadataProvider.get()), {
                    stableID: D,
                    sessionID: G,
                    sdkType: F,
                    fallbackUrl: Z
                })
            }))
        };

    function E_9(A, B) {
        if ((A === null || A === void 0 ? void 0 : A.signal.aborted) && typeof A.signal.reason === "string") return A.signal.reason;
        if (typeof B === "string") return B;
        if (B instanceof Error) return `${B.name}: ${B.message}`;
        return "Unknown Error"
    }

    function U_9(A) {
        return (A === null || A === void 0 ? void 0 : A.signal.aborted) && typeof A.signal.reason === "string" && A.signal.reason.includes("Timeout") || !1
    }

    function w_9(A, B) {
        if (A.urlConfig.endpoint !== Iw.Endpoint._initialize) return;
        ni1.Diagnostics._markInitNetworkReqStart(A.sdkKey, {
            attempt: B
        })
    }

    function Jo0(A, B, Q, Z, D) {
        if (A.urlConfig.endpoint !== Iw.Endpoint._initialize) return;
        ni1.Diagnostics._markInitNetworkReqEnd(A.sdkKey, ni1.Diagnostics._getDiagnosticsData(B, Q, Z, D))
    }

    function $_9(A) {
        return Tp(this, void 0, void 0, function*() {
            yield new Promise((B) => setTimeout(B, Math.min(X_9 * (A * A), V_9)))
        })
    }
});