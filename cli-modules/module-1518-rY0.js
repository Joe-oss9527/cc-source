var rY0 = E((bd2) => {
    Object.defineProperty(bd2, "__esModule", {
        value: !0
    });
    bd2.DeltaMetricProcessor = void 0;
    var mG6 = A$(),
        sY0 = P31();
    class vd2 {
        _aggregator;
        _activeCollectionStorage = new sY0.AttributeHashMap;
        _cumulativeMemoStorage = new sY0.AttributeHashMap;
        _cardinalityLimit;
        _overflowAttributes = {
            "otel.metric.overflow": !0
        };
        _overflowHashCode;
        constructor(A, B) {
            this._aggregator = A, this._cardinalityLimit = (B ?? 2000) - 1, this._overflowHashCode = mG6.hashAttributes(this._overflowAttributes)
        }
        record(A, B, Q, Z) {
            let D = this._activeCollectionStorage.get(B);
            if (!D) {
                if (this._activeCollectionStorage.size >= this._cardinalityLimit) {
                    this._activeCollectionStorage.getOrDefault(this._overflowAttributes, () => this._aggregator.createAccumulation(Z))?.record(A);
                    return
                }
                D = this._aggregator.createAccumulation(Z), this._activeCollectionStorage.set(B, D)
            }
            D?.record(A)
        }
        batchCumulate(A, B) {
            Array.from(A.entries()).forEach(([Q, Z, D]) => {
                let G = this._aggregator.createAccumulation(B);
                G?.record(Z);
                let F = G;
                if (this._cumulativeMemoStorage.has(Q, D)) {
                    let I = this._cumulativeMemoStorage.get(Q, D);
                    F = this._aggregator.diff(I, G)
                } else if (this._cumulativeMemoStorage.size >= this._cardinalityLimit) {
                    if (Q = this._overflowAttributes, D = this._overflowHashCode, this._cumulativeMemoStorage.has(Q, D)) {
                        let I = this._cumulativeMemoStorage.get(Q, D);
                        F = this._aggregator.diff(I, G)
                    }
                }
                if (this._activeCollectionStorage.has(Q, D)) {
                    let I = this._activeCollectionStorage.get(Q, D);
                    F = this._aggregator.merge(I, F)
                }
                this._cumulativeMemoStorage.set(Q, G, D), this._activeCollectionStorage.set(Q, F, D)
            })
        }
        collect() {
            let A = this._activeCollectionStorage;
            return this._activeCollectionStorage = new sY0.AttributeHashMap, A
        }
    }
    bd2.DeltaMetricProcessor = vd2
});