var Rr0 = E((Yy) => {
    var gi1 = Yy && Yy.__awaiter || function(A, B, Q, Z) {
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
    Object.defineProperty(Yy, "__esModule", {
        value: !0
    });
    Yy._makeDataAdapterResult = Yy.DataAdapterCore = void 0;
    var nV1 = hW(),
        Rk9 = iV1(),
        aV1 = fi1(),
        Iy = MO(),
        $r0 = hi1(),
        qr0 = 10;
    class Nr0 {
        constructor(A, B) {
            this._adapterName = A, this._cacheSuffix = B, this._options = null, this._sdkKey = null, this._lastModifiedStoreKey = `statsig.last_modified_time.${B}`, this._inMemoryCache = new Lr0
        }
        attach(A, B) {
            this._sdkKey = A, this._options = B
        }
        getDataSync(A) {
            let B = A && aV1._normalizeUser(A, this._options),
                Q = this._getCacheKey(B),
                Z = this._inMemoryCache.get(Q, B);
            if (Z) return Z;
            let D = this._loadFromCache(Q);
            if (D) return this._inMemoryCache.add(Q, D), this._inMemoryCache.get(Q, B);
            return null
        }
        setData(A, B) {
            let Q = B && aV1._normalizeUser(B, this._options),
                Z = this._getCacheKey(Q);
            this._inMemoryCache.add(Z, sV1("Bootstrap", A, null, Q))
        }
        _getDataAsyncImpl(A, B, Q) {
            return gi1(this, void 0, void 0, function*() {
                if (!Iy.Storage.isReady()) yield Iy.Storage.isReadyResolver();
                let Z = A !== null && A !== void 0 ? A : this.getDataSync(B),
                    D = [this._fetchAndPrepFromNetwork(Z, B, Q)];
                if (Q === null || Q === void 0 ? void 0 : Q.timeoutMs) D.push(new Promise((G) => setTimeout(G, Q.timeoutMs)).then(() => {
                    return nV1.Log.debug("Fetching latest value timed out"), null
                }));
                return yield Promise.race(D)
            })
        }
        _prefetchDataImpl(A, B) {
            return gi1(this, void 0, void 0, function*() {
                let Q = A && aV1._normalizeUser(A, this._options),
                    Z = this._getCacheKey(Q),
                    D = yield this._getDataAsyncImpl(null, Q, B);
                if (D) this._inMemoryCache.add(Z, Object.assign(Object.assign({}, D), {
                    source: "Prefetch"
                }))
            })
        }
        _fetchAndPrepFromNetwork(A, B, Q) {
            var Z;
            return gi1(this, void 0, void 0, function*() {
                let D = (Z = A === null || A === void 0 ? void 0 : A.data) !== null && Z !== void 0 ? Z : null,
                    G = A != null && this._isCachedResultValidFor204(A, B),
                    F = yield this._fetchFromNetwork(D, B, Q, G);
                if (!F) return nV1.Log.debug("No response returned for latest value"), null;
                let I = $r0._typedJsonParse(F, "has_updates", "Response"),
                    Y = this._getSdkKey(),
                    W = Rk9.StableID.get(Y),
                    J = null;
                if ((I === null || I === void 0 ? void 0 : I.has_updates) === !0) J = sV1("Network", F, W, B);
                else if (D && (I === null || I === void 0 ? void 0 : I.has_updates) === !1) J = sV1("NetworkNotModified", D, W, B);
                else return null;
                let X = this._getCacheKey(B);
                return this._inMemoryCache.add(X, J), this._writeToCache(X, J), J
            })
        }
        _getSdkKey() {
            if (this._sdkKey != null) return this._sdkKey;
            return nV1.Log.error(`${this._adapterName} is not attached to a Client`), ""
        }
        _loadFromCache(A) {
            var B;
            let Q = (B = Iy.Storage.getItem) === null || B === void 0 ? void 0 : B.call(Iy.Storage, A);
            if (Q == null) return null;
            let Z = $r0._typedJsonParse(Q, "source", "Cached Result");
            return Z ? Object.assign(Object.assign({}, Z), {
                source: "Cache"
            }) : null
        }
        _writeToCache(A, B) {
            Iy.Storage.setItem(A, JSON.stringify(B)), this._runLocalStorageCacheEviction(A)
        }
        _runLocalStorageCacheEviction(A) {
            var B;
            let Q = (B = Iy._getObjectFromStorage(this._lastModifiedStoreKey)) !== null && B !== void 0 ? B : {};
            Q[A] = Date.now();
            let Z = Mr0(Q, qr0);
            if (Z) delete Q[Z], Iy.Storage.removeItem(Z);
            Iy._setObjectInStorage(this._lastModifiedStoreKey, Q)
        }
    }
    Yy.DataAdapterCore = Nr0;

    function sV1(A, B, Q, Z) {
        return {
            source: A,
            data: B,
            receivedAt: Date.now(),
            stableID: Q,
            fullUserHash: aV1._getFullUserHash(Z)
        }
    }
    Yy._makeDataAdapterResult = sV1;
    class Lr0 {
        constructor() {
            this._data = {}
        }
        get(A, B) {
            var Q;
            let Z = this._data[A],
                D = Z === null || Z === void 0 ? void 0 : Z.stableID,
                G = (Q = B === null || B === void 0 ? void 0 : B.customIDs) === null || Q === void 0 ? void 0 : Q.stableID;
            if (G && D && G !== D) return nV1.Log.warn("'StatsigUser.customIDs.stableID' mismatch"), null;
            return Z
        }
        add(A, B) {
            let Q = Mr0(this._data, qr0 - 1);
            if (Q) delete this._data[Q];
            this._data[A] = B
        }
        merge(A) {
            this._data = Object.assign(Object.assign({}, this._data), A)
        }
    }

    function Mr0(A, B) {
        let Q = Object.keys(A);
        if (Q.length <= B) return null;
        return Q.reduce((Z, D) => {
            let G = A[Z],
                F = A[D];
            if (typeof G === "object" && typeof F === "object") return F.receivedAt < G.receivedAt ? D : Z;
            return F < G ? D : Z
        })
    }
});