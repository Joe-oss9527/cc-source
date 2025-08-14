var Cu2 = E((Vu2) => {
    Object.defineProperty(Vu2, "__esModule", {
        value: !0
    });
    Vu2.SumAggregator = Vu2.SumAccumulation = void 0;
    var iZ6 = Qt(),
        nZ6 = r_();
    class pu {
        startTime;
        monotonic;
        _current;
        reset;
        constructor(A, B, Q = 0, Z = !1) {
            this.startTime = A, this.monotonic = B, this._current = Q, this.reset = Z
        }
        record(A) {
            if (this.monotonic && A < 0) return;
            this._current += A
        }
        setStartTime(A) {
            this.startTime = A
        }
        toPointValue() {
            return this._current
        }
    }
    Vu2.SumAccumulation = pu;
    class Xu2 {
        monotonic;
        kind = iZ6.AggregatorKind.SUM;
        constructor(A) {
            this.monotonic = A
        }
        createAccumulation(A) {
            return new pu(A, this.monotonic)
        }
        merge(A, B) {
            let Q = A.toPointValue(),
                Z = B.toPointValue();
            if (B.reset) return new pu(B.startTime, this.monotonic, Z, B.reset);
            return new pu(A.startTime, this.monotonic, Q + Z)
        }
        diff(A, B) {
            let Q = A.toPointValue(),
                Z = B.toPointValue();
            if (this.monotonic && Q > Z) return new pu(B.startTime, this.monotonic, Z, !0);
            return new pu(B.startTime, this.monotonic, Z - Q)
        }
        toMetricData(A, B, Q, Z) {
            return {
                descriptor: A,
                aggregationTemporality: B,
                dataPointType: nZ6.DataPointType.SUM,
                dataPoints: Q.map(([D, G]) => {
                    return {
                        attributes: D,
                        startTime: G.startTime,
                        endTime: Z,
                        value: G.toPointValue()
                    }
                }),
                isMonotonic: this.monotonic
            }
        }
    }
    Vu2.SumAggregator = Xu2
});