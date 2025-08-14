var L31 = E((Pu2) => {
    Object.defineProperty(Pu2, "__esModule", {
        value: !0
    });
    Pu2.toAggregation = Pu2.AggregationType = void 0;
    var nu = Ou2(),
        au;
    (function(A) {
        A[A.DEFAULT = 0] = "DEFAULT", A[A.DROP = 1] = "DROP", A[A.SUM = 2] = "SUM", A[A.LAST_VALUE = 3] = "LAST_VALUE", A[A.EXPLICIT_BUCKET_HISTOGRAM = 4] = "EXPLICIT_BUCKET_HISTOGRAM", A[A.EXPONENTIAL_HISTOGRAM = 5] = "EXPONENTIAL_HISTOGRAM"
    })(au = Pu2.AggregationType || (Pu2.AggregationType = {}));

    function FD6(A) {
        switch (A.type) {
            case au.DEFAULT:
                return nu.DEFAULT_AGGREGATION;
            case au.DROP:
                return nu.DROP_AGGREGATION;
            case au.SUM:
                return nu.SUM_AGGREGATION;
            case au.LAST_VALUE:
                return nu.LAST_VALUE_AGGREGATION;
            case au.EXPONENTIAL_HISTOGRAM: {
                let B = A;
                return new nu.ExponentialHistogramAggregation(B.options?.maxSize, B.options?.recordMinMax)
            }
            case au.EXPLICIT_BUCKET_HISTOGRAM: {
                let B = A;
                if (B.options == null) return nu.HISTOGRAM_AGGREGATION;
                else return new nu.ExplicitBucketHistogramAggregation(B.options?.boundaries, B.options?.recordMinMax)
            }
            default:
                throw new Error("Unsupported Aggregation")
        }
    }
    Pu2.toAggregation = FD6
});