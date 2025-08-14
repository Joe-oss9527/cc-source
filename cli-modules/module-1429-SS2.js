var SS2 = E((TS2) => {
    Object.defineProperty(TS2, "__esModule", {
        value: !0
    });
    TS2.HistogramAggregator = TS2.HistogramAccumulation = void 0;
    var U16 = Qt(),
        K31 = r_(),
        w16 = A$();

    function $16(A) {
        let B = A.map(() => 0);
        return B.push(0), {
            buckets: {
                boundaries: A,
                counts: B
            },
            sum: 0,
            count: 0,
            hasMinMax: !1,
            min: 1 / 0,
            max: -1 / 0
        }
    }
    class C31 {
        startTime;
        _boundaries;
        _recordMinMax;
        _current;
        constructor(A, B, Q = !0, Z = $16(B)) {
            this.startTime = A, this._boundaries = B, this._recordMinMax = Q, this._current = Z
        }
        record(A) {
            if (Number.isNaN(A)) return;
            if (this._current.count += 1, this._current.sum += A, this._recordMinMax) this._current.min = Math.min(A, this._current.min), this._current.max = Math.max(A, this._current.max), this._current.hasMinMax = !0;
            let B = w16.binarySearchUB(this._boundaries, A);
            this._current.buckets.counts[B] += 1
        }
        setStartTime(A) {
            this.startTime = A
        }
        toPointValue() {
            return this._current
        }
    }
    TS2.HistogramAccumulation = C31;
    class OS2 {
        _boundaries;
        _recordMinMax;
        kind = U16.AggregatorKind.HISTOGRAM;
        constructor(A, B) {
            this._boundaries = A, this._recordMinMax = B
        }
        createAccumulation(A) {
            return new C31(A, this._boundaries, this._recordMinMax)
        }
        merge(A, B) {
            let Q = A.toPointValue(),
                Z = B.toPointValue(),
                D = Q.buckets.counts,
                G = Z.buckets.counts,
                F = new Array(D.length);
            for (let W = 0; W < D.length; W++) F[W] = D[W] + G[W];
            let I = 1 / 0,
                Y = -1 / 0;
            if (this._recordMinMax) {
                if (Q.hasMinMax && Z.hasMinMax) I = Math.min(Q.min, Z.min), Y = Math.max(Q.max, Z.max);
                else if (Q.hasMinMax) I = Q.min, Y = Q.max;
                else if (Z.hasMinMax) I = Z.min, Y = Z.max
            }
            return new C31(A.startTime, Q.buckets.boundaries, this._recordMinMax, {
                buckets: {
                    boundaries: Q.buckets.boundaries,
                    counts: F
                },
                count: Q.count + Z.count,
                sum: Q.sum + Z.sum,
                hasMinMax: this._recordMinMax && (Q.hasMinMax || Z.hasMinMax),
                min: I,
                max: Y
            })
        }
        diff(A, B) {
            let Q = A.toPointValue(),
                Z = B.toPointValue(),
                D = Q.buckets.counts,
                G = Z.buckets.counts,
                F = new Array(D.length);
            for (let I = 0; I < D.length; I++) F[I] = G[I] - D[I];
            return new C31(B.startTime, Q.buckets.boundaries, this._recordMinMax, {
                buckets: {
                    boundaries: Q.buckets.boundaries,
                    counts: F
                },
                count: Z.count - Q.count,
                sum: Z.sum - Q.sum,
                hasMinMax: !1,
                min: 1 / 0,
                max: -1 / 0
            })
        }
        toMetricData(A, B, Q, Z) {
            return {
                descriptor: A,
                aggregationTemporality: B,
                dataPointType: K31.DataPointType.HISTOGRAM,
                dataPoints: Q.map(([D, G]) => {
                    let F = G.toPointValue(),
                        I = A.type === K31.InstrumentType.GAUGE || A.type === K31.InstrumentType.UP_DOWN_COUNTER || A.type === K31.InstrumentType.OBSERVABLE_GAUGE || A.type === K31.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER;
                    return {
                        attributes: D,
                        startTime: G.startTime,
                        endTime: Z,
                        value: {
                            min: F.hasMinMax ? F.min : void 0,
                            max: F.hasMinMax ? F.max : void 0,
                            sum: !I ? F.sum : void 0,
                            buckets: F.buckets,
                            count: F.count
                        }
                    }
                })
            }
        }
    }
    TS2.HistogramAggregator = OS2
});