var oY0 = E((hd2) => {
    Object.defineProperty(hd2, "__esModule", {
        value: !0
    });
    hd2.TemporalMetricProcessor = void 0;
    var dG6 = IT1(),
        cG6 = P31();
    class S31 {
        _aggregator;
        _unreportedAccumulations = new Map;
        _reportHistory = new Map;
        constructor(A, B) {
            this._aggregator = A, B.forEach((Q) => {
                this._unreportedAccumulations.set(Q, [])
            })
        }
        buildMetrics(A, B, Q, Z) {
            this._stashAccumulations(Q);
            let D = this._getMergedUnreportedAccumulations(A),
                G = D,
                F;
            if (this._reportHistory.has(A)) {
                let Y = this._reportHistory.get(A),
                    W = Y.collectionTime;
                if (F = Y.aggregationTemporality, F === dG6.AggregationTemporality.CUMULATIVE) G = S31.merge(Y.accumulations, D, this._aggregator);
                else G = S31.calibrateStartTime(Y.accumulations, D, W)
            } else F = A.selectAggregationTemporality(B.type);
            this._reportHistory.set(A, {
                accumulations: G,
                collectionTime: Z,
                aggregationTemporality: F
            });
            let I = lG6(G);
            if (I.length === 0) return;
            return this._aggregator.toMetricData(B, F, I, Z)
        }
        _stashAccumulations(A) {
            let B = this._unreportedAccumulations.keys();
            for (let Q of B) {
                let Z = this._unreportedAccumulations.get(Q);
                if (Z === void 0) Z = [], this._unreportedAccumulations.set(Q, Z);
                Z.push(A)
            }
        }
        _getMergedUnreportedAccumulations(A) {
            let B = new cG6.AttributeHashMap,
                Q = this._unreportedAccumulations.get(A);
            if (this._unreportedAccumulations.set(A, []), Q === void 0) return B;
            for (let Z of Q) B = S31.merge(B, Z, this._aggregator);
            return B
        }
        static merge(A, B, Q) {
            let Z = A,
                D = B.entries(),
                G = D.next();
            while (G.done !== !0) {
                let [F, I, Y] = G.value;
                if (A.has(F, Y)) {
                    let W = A.get(F, Y),
                        J = Q.merge(W, I);
                    Z.set(F, J, Y)
                } else Z.set(F, I, Y);
                G = D.next()
            }
            return Z
        }
        static calibrateStartTime(A, B, Q) {
            for (let [Z, D] of A.keys()) B.get(Z, D)?.setStartTime(Q);
            return B
        }
    }
    hd2.TemporalMetricProcessor = S31;

    function lG6(A) {
        return Array.from(A.entries())
    }
});