var Ju2 = E((Yu2) => {
    Object.defineProperty(Yu2, "__esModule", {
        value: !0
    });
    Yu2.LastValueAggregator = Yu2.LastValueAccumulation = void 0;
    var cZ6 = Qt(),
        $31 = b3(),
        lZ6 = r_();
    class q31 {
        startTime;
        _current;
        sampleTime;
        constructor(A, B = 0, Q = [0, 0]) {
            this.startTime = A, this._current = B, this.sampleTime = Q
        }
        record(A) {
            this._current = A, this.sampleTime = $31.millisToHrTime(Date.now())
        }
        setStartTime(A) {
            this.startTime = A
        }
        toPointValue() {
            return this._current
        }
    }
    Yu2.LastValueAccumulation = q31;
    class Iu2 {
        kind = cZ6.AggregatorKind.LAST_VALUE;
        createAccumulation(A) {
            return new q31(A)
        }
        merge(A, B) {
            let Q = $31.hrTimeToMicroseconds(B.sampleTime) >= $31.hrTimeToMicroseconds(A.sampleTime) ? B : A;
            return new q31(A.startTime, Q.toPointValue(), Q.sampleTime)
        }
        diff(A, B) {
            let Q = $31.hrTimeToMicroseconds(B.sampleTime) >= $31.hrTimeToMicroseconds(A.sampleTime) ? B : A;
            return new q31(B.startTime, Q.toPointValue(), Q.sampleTime)
        }
        toMetricData(A, B, Q, Z) {
            return {
                descriptor: A,
                aggregationTemporality: B,
                dataPointType: lZ6.DataPointType.GAUGE,
                dataPoints: Q.map(([D, G]) => {
                    return {
                        attributes: D,
                        startTime: G.startTime,
                        endTime: Z,
                        value: G.toPointValue()
                    }
                })
            }
        }
    }
    Yu2.LastValueAggregator = Iu2
});