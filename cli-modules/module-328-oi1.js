var oi1 = E((sB1) => {
    var no0 = sB1 && sB1.__awaiter || function(A, B, Q, Z) {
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
    Object.defineProperty(sB1, "__esModule", {
        value: !0
    });
    var BK1 = Jy(),
        Ax9 = io0();
    class ao0 extends BK1.NetworkCore {
        constructor(A, B) {
            super(A, B);
            let Q = A === null || A === void 0 ? void 0 : A.networkConfig;
            this._initializeUrlConfig = new BK1.UrlConfiguration(BK1.Endpoint._initialize, Q === null || Q === void 0 ? void 0 : Q.initializeUrl, Q === null || Q === void 0 ? void 0 : Q.api, Q === null || Q === void 0 ? void 0 : Q.initializeFallbackUrls)
        }
        fetchEvaluations(A, B, Q, Z, D) {
            return no0(this, void 0, void 0, function*() {
                let G = B ? BK1._typedJsonParse(B, "has_updates", "InitializeResponse") : null,
                    F = {
                        user: Z,
                        hash: "djb2",
                        deltasResponseRequested: !1,
                        full_checksum: null
                    };
                if (G === null || G === void 0 ? void 0 : G.has_updates) F = Object.assign(Object.assign({}, F), {
                    sinceTime: D ? G.time : 0,
                    previousDerivedFields: "derived_fields" in G && D ? G.derived_fields : {},
                    deltasResponseRequested: !0,
                    full_checksum: G.full_checksum
                });
                return this._fetchEvaluations(A, G, F, Q)
            })
        }
        _fetchEvaluations(A, B, Q, Z) {
            var D, G;
            return no0(this, void 0, void 0, function*() {
                let F = yield this.post({
                    sdkKey: A,
                    urlConfig: this._initializeUrlConfig,
                    data: Q,
                    retries: 2,
                    isStatsigEncodable: !0,
                    priority: Z
                });
                if ((F === null || F === void 0 ? void 0 : F.code) === 204) return '{"has_updates": false}';
                if ((F === null || F === void 0 ? void 0 : F.code) !== 200) return (D = F === null || F === void 0 ? void 0 : F.body) !== null && D !== void 0 ? D : null;
                if ((B === null || B === void 0 ? void 0 : B.has_updates) !== !0 || ((G = F.body) === null || G === void 0 ? void 0 : G.includes('"is_delta":true')) !== !0 || Q.deltasResponseRequested !== !0) return F.body;
                let I = Ax9._resolveDeltasResponse(B, F.body);
                if (typeof I === "string") return I;
                return this._fetchEvaluations(A, B, Object.assign(Object.assign(Object.assign({}, Q), I), {
                    deltasResponseRequested: !1
                }), Z)
            })
        }
    }
    sB1.default = ao0
});