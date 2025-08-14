var Ou2 = E(($u2) => {
    Object.defineProperty($u2, "__esModule", {
        value: !0
    });
    $u2.DEFAULT_AGGREGATION = $u2.EXPONENTIAL_HISTOGRAM_AGGREGATION = $u2.HISTOGRAM_AGGREGATION = $u2.LAST_VALUE_AGGREGATION = $u2.SUM_AGGREGATION = $u2.DROP_AGGREGATION = $u2.DefaultAggregation = $u2.ExponentialHistogramAggregation = $u2.ExplicitBucketHistogramAggregation = $u2.HistogramAggregation = $u2.LastValueAggregation = $u2.SumAggregation = $u2.DropAggregation = void 0;
    var oZ6 = JQ(),
        iu = wu2(),
        BM = r_();
    class LT1 {
        static DEFAULT_INSTANCE = new iu.DropAggregator;
        createAggregator(A) {
            return LT1.DEFAULT_INSTANCE
        }
    }
    $u2.DropAggregation = LT1;
    class N31 {
        static MONOTONIC_INSTANCE = new iu.SumAggregator(!0);
        static NON_MONOTONIC_INSTANCE = new iu.SumAggregator(!1);
        createAggregator(A) {
            switch (A.type) {
                case BM.InstrumentType.COUNTER:
                case BM.InstrumentType.OBSERVABLE_COUNTER:
                case BM.InstrumentType.HISTOGRAM:
                    return N31.MONOTONIC_INSTANCE;
                default:
                    return N31.NON_MONOTONIC_INSTANCE
            }
        }
    }
    $u2.SumAggregation = N31;
    class MT1 {
        static DEFAULT_INSTANCE = new iu.LastValueAggregator;
        createAggregator(A) {
            return MT1.DEFAULT_INSTANCE
        }
    }
    $u2.LastValueAggregation = MT1;
    class RT1 {
        static DEFAULT_INSTANCE = new iu.HistogramAggregator([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1000, 2500, 5000, 7500, 1e4], !0);
        createAggregator(A) {
            return RT1.DEFAULT_INSTANCE
        }
    }
    $u2.HistogramAggregation = RT1;
    class TY0 {
        _recordMinMax;
        _boundaries;
        constructor(A, B = !0) {
            if (this._recordMinMax = B, A == null) throw new Error("ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array");
            A = A.concat(), A = A.sort((D, G) => D - G);
            let Q = A.lastIndexOf(-1 / 0),
                Z = A.indexOf(1 / 0);
            if (Z === -1) Z = void 0;
            this._boundaries = A.slice(Q + 1, Z)
        }
        createAggregator(A) {
            return new iu.HistogramAggregator(this._boundaries, this._recordMinMax)
        }
    }
    $u2.ExplicitBucketHistogramAggregation = TY0;
    class PY0 {
        _maxSize;
        _recordMinMax;
        constructor(A = 160, B = !0) {
            this._maxSize = A, this._recordMinMax = B
        }
        createAggregator(A) {
            return new iu.ExponentialHistogramAggregator(this._maxSize, this._recordMinMax)
        }
    }
    $u2.ExponentialHistogramAggregation = PY0;
    class SY0 {
        _resolve(A) {
            switch (A.type) {
                case BM.InstrumentType.COUNTER:
                case BM.InstrumentType.UP_DOWN_COUNTER:
                case BM.InstrumentType.OBSERVABLE_COUNTER:
                case BM.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
                    return $u2.SUM_AGGREGATION;
                case BM.InstrumentType.GAUGE:
                case BM.InstrumentType.OBSERVABLE_GAUGE:
                    return $u2.LAST_VALUE_AGGREGATION;
                case BM.InstrumentType.HISTOGRAM: {
                    if (A.advice.explicitBucketBoundaries) return new TY0(A.advice.explicitBucketBoundaries);
                    return $u2.HISTOGRAM_AGGREGATION
                }
            }
            return oZ6.diag.warn(`Unable to recognize instrument type: ${A.type}`), $u2.DROP_AGGREGATION
        }
        createAggregator(A) {
            return this._resolve(A).createAggregator(A)
        }
    }
    $u2.DefaultAggregation = SY0;
    $u2.DROP_AGGREGATION = new LT1;
    $u2.SUM_AGGREGATION = new N31;
    $u2.LAST_VALUE_AGGREGATION = new MT1;
    $u2.HISTOGRAM_AGGREGATION = new RT1;
    $u2.EXPONENTIAL_HISTOGRAM_AGGREGATION = new PY0;
    $u2.DEFAULT_AGGREGATION = new SY0
});