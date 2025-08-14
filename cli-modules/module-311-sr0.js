var sr0 = E((Wy) => {
    var cr0 = Wy && Wy.__awaiter || function(A, B, Q, Z) {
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
    Object.defineProperty(Wy, "__esModule", {
        value: !0
    });
    Wy._isDomainFailure = Wy.NetworkFallbackResolver = void 0;
    var ck9 = dr0(),
        lk9 = $p(),
        pk9 = hW(),
        ci1 = MO(),
        lr0 = 604800000,
        ik9 = 14400000;
    class ir0 {
        constructor(A) {
            var B;
            this._fallbackInfo = null, this._errorBoundary = null, this._dnsQueryCooldowns = {}, this._networkOverrideFunc = (B = A.networkConfig) === null || B === void 0 ? void 0 : B.networkOverrideFunc
        }
        setErrorBoundary(A) {
            this._errorBoundary = A
        }
        tryBumpExpiryTime(A, B) {
            var Q;
            let Z = (Q = this._fallbackInfo) === null || Q === void 0 ? void 0 : Q[B.endpoint];
            if (!Z) return;
            Z.expiryTime = Date.now() + lr0, di1(A, Object.assign(Object.assign({}, this._fallbackInfo), {
                [B.endpoint]: Z
            }))
        }
        getActiveFallbackUrl(A, B) {
            var Q, Z;
            let D = this._fallbackInfo;
            if (D == null) D = (Q = nk9(A)) !== null && Q !== void 0 ? Q : {}, this._fallbackInfo = D;
            let G = D[B.endpoint];
            if (!G || Date.now() > ((Z = G.expiryTime) !== null && Z !== void 0 ? Z : 0)) return delete D[B.endpoint], this._fallbackInfo = D, di1(A, this._fallbackInfo), null;
            if (G.url) return G.url;
            return null
        }
        getFallbackFromProvided(A) {
            let B = pr0(A);
            if (B) return A.replace(B, "");
            return null
        }
        tryFetchUpdatedFallbackInfo(A, B, Q, Z) {
            var D, G;
            return cr0(this, void 0, void 0, function*() {
                try {
                    if (!nr0(Q, Z)) return !1;
                    let I = B.customUrl == null && B.fallbackUrls == null ? yield this._tryFetchFallbackUrlsFromNetwork(B): B.fallbackUrls, Y = this._pickNewFallbackUrl((D = this._fallbackInfo) === null || D === void 0 ? void 0 : D[B.endpoint], I);
                    if (!Y) return !1;
                    return this._updateFallbackInfoWithNewUrl(A, B.endpoint, Y), !0
                } catch (F) {
                    return (G = this._errorBoundary) === null || G === void 0 || G.logError("tryFetchUpdatedFallbackInfo", F), !1
                }
            })
        }
        _updateFallbackInfoWithNewUrl(A, B, Q) {
            var Z, D, G;
            let F = {
                    url: Q,
                    expiryTime: Date.now() + lr0,
                    previous: []
                },
                I = (Z = this._fallbackInfo) === null || Z === void 0 ? void 0 : Z[B];
            if (I) F.previous.push(...I.previous);
            if (F.previous.length > 10) F.previous = [];
            let Y = (G = (D = this._fallbackInfo) === null || D === void 0 ? void 0 : D[B]) === null || G === void 0 ? void 0 : G.url;
            if (Y != null) F.previous.push(Y);
            this._fallbackInfo = Object.assign(Object.assign({}, this._fallbackInfo), {
                [B]: F
            }), di1(A, this._fallbackInfo)
        }
        _tryFetchFallbackUrlsFromNetwork(A) {
            var B;
            return cr0(this, void 0, void 0, function*() {
                let Q = this._dnsQueryCooldowns[A.endpoint];
                if (Q && Date.now() < Q) return null;
                this._dnsQueryCooldowns[A.endpoint] = Date.now() + ik9;
                let Z = [],
                    D = yield ck9._fetchTxtRecords((B = this._networkOverrideFunc) !== null && B !== void 0 ? B : fetch), G = pr0(A.defaultUrl);
                for (let F of D) {
                    if (!F.startsWith(A.endpointDnsKey + "=")) continue;
                    let I = F.split("=");
                    if (I.length > 1) {
                        let Y = I[1];
                        if (Y.endsWith("/")) Y = Y.slice(0, -1);
                        Z.push(`https://${Y}${G}`)
                    }
                }
                return Z
            })
        }
        _pickNewFallbackUrl(A, B) {
            var Q;
            if (B == null) return null;
            let Z = new Set((Q = A === null || A === void 0 ? void 0 : A.previous) !== null && Q !== void 0 ? Q : []),
                D = A === null || A === void 0 ? void 0 : A.url,
                G = null;
            for (let F of B) {
                let I = F.endsWith("/") ? F.slice(0, -1) : F;
                if (!Z.has(F) && I !== D) {
                    G = I;
                    break
                }
            }
            return G
        }
    }
    Wy.NetworkFallbackResolver = ir0;

    function nr0(A, B) {
        var Q;
        let Z = (Q = A === null || A === void 0 ? void 0 : A.toLowerCase()) !== null && Q !== void 0 ? Q : "";
        return B || Z.includes("uncaught exception") || Z.includes("failed to fetch") || Z.includes("networkerror when attempting to fetch resource")
    }
    Wy._isDomainFailure = nr0;

    function ar0(A) {
        return `statsig.network_fallback.${lk9._DJB2(A)}`
    }

    function di1(A, B) {
        let Q = ar0(A);
        if (!B || Object.keys(B).length === 0) {
            ci1.Storage.removeItem(Q);
            return
        }
        ci1.Storage.setItem(Q, JSON.stringify(B))
    }

    function nk9(A) {
        let B = ar0(A),
            Q = ci1.Storage.getItem(B);
        if (!Q) return null;
        try {
            return JSON.parse(Q)
        } catch (Z) {
            return pk9.Log.error("Failed to parse FallbackInfo"), null
        }
    }

    function pr0(A) {
        try {
            return new URL(A).pathname
        } catch (B) {
            return null
        }
    }
});