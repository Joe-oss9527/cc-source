var At0 = E((jp) => {
    var Ix9 = jp && jp.__awaiter || function(A, B, Q, Z) {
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
    Object.defineProperty(jp, "__esModule", {
        value: !0
    });
    jp.StatsigEvaluationsDataAdapter = void 0;
    var Xh = Jy(),
        Yx9 = oi1();
    class eo0 extends Xh.DataAdapterCore {
        constructor() {
            super("EvaluationsDataAdapter", "evaluations");
            this._network = null, this._options = null
        }
        attach(A, B) {
            super.attach(A, B), this._network = new Yx9.default(B !== null && B !== void 0 ? B : {})
        }
        getDataAsync(A, B, Q) {
            return this._getDataAsyncImpl(A, Xh._normalizeUser(B, this._options), Q)
        }
        prefetchData(A, B) {
            return this._prefetchDataImpl(A, B)
        }
        setData(A) {
            let B = Xh._typedJsonParse(A, "has_updates", "data");
            if (B && "user" in B) super.setData(A, B.user);
            else Xh.Log.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.")
        }
        setDataLegacy(A, B) {
            super.setData(A, B)
        }
        _fetchFromNetwork(A, B, Q, Z) {
            var D;
            return Ix9(this, void 0, void 0, function*() {
                let G = yield(D = this._network) === null || D === void 0 ? void 0 : D.fetchEvaluations(this._getSdkKey(), A, Q === null || Q === void 0 ? void 0 : Q.priority, B, Z);
                return G !== null && G !== void 0 ? G : null
            })
        }
        _getCacheKey(A) {
            var B;
            let Q = Xh._getStorageKey(this._getSdkKey(), A, (B = this._options) === null || B === void 0 ? void 0 : B.customUserCacheKeyFunc);
            return `${Xh.DataAdapterCachePrefix}.${this._cacheSuffix}.${Q}`
        }
        _isCachedResultValidFor204(A, B) {
            return A.fullUserHash != null && A.fullUserHash === Xh._getFullUserHash(B)
        }
    }
    jp.StatsigEvaluationsDataAdapter = eo0
});