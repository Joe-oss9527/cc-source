var Ij2 = E((Gj2) => {
    Object.defineProperty(Gj2, "__esModule", {
        value: !0
    });
    Gj2.ExponentialHistogramAggregator = Gj2.ExponentialHistogramAccumulation = void 0;
    var u16 = Qt(),
        H31 = r_(),
        m16 = JQ(),
        Qj2 = kS2(),
        Zj2 = Bj2(),
        d16 = WT1();
    class Gt {
        low;
        high;
        static combine(A, B) {
            return new Gt(Math.min(A.low, B.low), Math.max(A.high, B.high))
        }
        constructor(A, B) {
            this.low = A, this.high = B
        }
    }
    var c16 = 20,
        l16 = 160,
        YY0 = 2;
    class XT1 {
        startTime;
        _maxSize;
        _recordMinMax;
        _sum;
        _count;
        _zeroCount;
        _min;
        _max;
        _positive;
        _negative;
        _mapping;
        constructor(A = A, B = l16, Q = !0, Z = 0, D = 0, G = 0, F = Number.POSITIVE_INFINITY, I = Number.NEGATIVE_INFINITY, Y = new Qj2.Buckets, W = new Qj2.Buckets, J = Zj2.getMapping(c16)) {
            if (this.startTime = A, this._maxSize = B, this._recordMinMax = Q, this._sum = Z, this._count = D, this._zeroCount = G, this._min = F, this._max = I, this._positive = Y, this._negative = W, this._mapping = J, this._maxSize < YY0) m16.diag.warn(`Exponential Histogram Max Size set to ${this._maxSize},                 changing to the minimum size of: ${YY0}`), this._maxSize = YY0
        }
        record(A) {
            this.updateByIncrement(A, 1)
        }
        setStartTime(A) {
            this.startTime = A
        }
        toPointValue() {
            return {
                hasMinMax: this._recordMinMax,
                min: this.min,
                max: this.max,
                sum: this.sum,
                positive: {
                    offset: this.positive.offset,
                    bucketCounts: this.positive.counts()
                },
                negative: {
                    offset: this.negative.offset,
                    bucketCounts: this.negative.counts()
                },
                count: this.count,
                scale: this.scale,
                zeroCount: this.zeroCount
            }
        }
        get sum() {
            return this._sum
        }
        get min() {
            return this._min
        }
        get max() {
            return this._max
        }
        get count() {
            return this._count
        }
        get zeroCount() {
            return this._zeroCount
        }
        get scale() {
            if (this._count === this._zeroCount) return 0;
            return this._mapping.scale
        }
        get positive() {
            return this._positive
        }
        get negative() {
            return this._negative
        }
        updateByIncrement(A, B) {
            if (Number.isNaN(A)) return;
            if (A > this._max) this._max = A;
            if (A < this._min) this._min = A;
            if (this._count += B, A === 0) {
                this._zeroCount += B;
                return
            }
            if (this._sum += A * B, A > 0) this._updateBuckets(this._positive, A, B);
            else this._updateBuckets(this._negative, -A, B)
        }
        merge(A) {
            if (this._count === 0) this._min = A.min, this._max = A.max;
            else if (A.count !== 0) {
                if (A.min < this.min) this._min = A.min;
                if (A.max > this.max) this._max = A.max
            }
            this.startTime = A.startTime, this._sum += A.sum, this._count += A.count, this._zeroCount += A.zeroCount;
            let B = this._minScale(A);
            this._downscale(this.scale - B), this._mergeBuckets(this.positive, A, A.positive, B), this._mergeBuckets(this.negative, A, A.negative, B)
        }
        diff(A) {
            this._min = 1 / 0, this._max = -1 / 0, this._sum -= A.sum, this._count -= A.count, this._zeroCount -= A.zeroCount;
            let B = this._minScale(A);
            this._downscale(this.scale - B), this._diffBuckets(this.positive, A, A.positive, B), this._diffBuckets(this.negative, A, A.negative, B)
        }
        clone() {
            return new XT1(this.startTime, this._maxSize, this._recordMinMax, this._sum, this._count, this._zeroCount, this._min, this._max, this.positive.clone(), this.negative.clone(), this._mapping)
        }
        _updateBuckets(A, B, Q) {
            let Z = this._mapping.mapToIndex(B),
                D = !1,
                G = 0,
                F = 0;
            if (A.length === 0) A.indexStart = Z, A.indexEnd = A.indexStart, A.indexBase = A.indexStart;
            else if (Z < A.indexStart && A.indexEnd - Z >= this._maxSize) D = !0, F = Z, G = A.indexEnd;
            else if (Z > A.indexEnd && Z - A.indexStart >= this._maxSize) D = !0, F = A.indexStart, G = Z;
            if (D) {
                let I = this._changeScale(G, F);
                this._downscale(I), Z = this._mapping.mapToIndex(B)
            }
            this._incrementIndexBy(A, Z, Q)
        }
        _incrementIndexBy(A, B, Q) {
            if (Q === 0) return;
            if (A.length === 0) A.indexStart = A.indexEnd = A.indexBase = B;
            if (B < A.indexStart) {
                let D = A.indexEnd - B;
                if (D >= A.backing.length) this._grow(A, D + 1);
                A.indexStart = B
            } else if (B > A.indexEnd) {
                let D = B - A.indexStart;
                if (D >= A.backing.length) this._grow(A, D + 1);
                A.indexEnd = B
            }
            let Z = B - A.indexBase;
            if (Z < 0) Z += A.backing.length;
            A.incrementBucket(Z, Q)
        }
        _grow(A, B) {
            let Q = A.backing.length,
                Z = A.indexBase - A.indexStart,
                D = Q - Z,
                G = d16.nextGreaterSquare(B);
            if (G > this._maxSize) G = this._maxSize;
            let F = G - Z;
            A.backing.growTo(G, D, F)
        }
        _changeScale(A, B) {
            let Q = 0;
            while (A - B >= this._maxSize) A >>= 1, B >>= 1, Q++;
            return Q
        }
        _downscale(A) {
            if (A === 0) return;
            if (A < 0) throw new Error(`impossible change of scale: ${this.scale}`);
            let B = this._mapping.scale - A;
            this._positive.downscale(A), this._negative.downscale(A), this._mapping = Zj2.getMapping(B)
        }
        _minScale(A) {
            let B = Math.min(this.scale, A.scale),
                Q = Gt.combine(this._highLowAtScale(this.positive, this.scale, B), this._highLowAtScale(A.positive, A.scale, B)),
                Z = Gt.combine(this._highLowAtScale(this.negative, this.scale, B), this._highLowAtScale(A.negative, A.scale, B));
            return Math.min(B - this._changeScale(Q.high, Q.low), B - this._changeScale(Z.high, Z.low))
        }
        _highLowAtScale(A, B, Q) {
            if (A.length === 0) return new Gt(0, -1);
            let Z = B - Q;
            return new Gt(A.indexStart >> Z, A.indexEnd >> Z)
        }
        _mergeBuckets(A, B, Q, Z) {
            let D = Q.offset,
                G = B.scale - Z;
            for (let F = 0; F < Q.length; F++) this._incrementIndexBy(A, D + F >> G, Q.at(F))
        }
        _diffBuckets(A, B, Q, Z) {
            let D = Q.offset,
                G = B.scale - Z;
            for (let F = 0; F < Q.length; F++) {
                let Y = (D + F >> G) - A.indexBase;
                if (Y < 0) Y += A.backing.length;
                A.decrementBucket(Y, Q.at(F))
            }
            A.trim()
        }
    }
    Gj2.ExponentialHistogramAccumulation = XT1;
    class Dj2 {
        _maxSize;
        _recordMinMax;
        kind = u16.AggregatorKind.EXPONENTIAL_HISTOGRAM;
        constructor(A, B) {
            this._maxSize = A, this._recordMinMax = B
        }
        createAccumulation(A) {
            return new XT1(A, this._maxSize, this._recordMinMax)
        }
        merge(A, B) {
            let Q = B.clone();
            return Q.merge(A), Q
        }
        diff(A, B) {
            let Q = B.clone();
            return Q.diff(A), Q
        }
        toMetricData(A, B, Q, Z) {
            return {
                descriptor: A,
                aggregationTemporality: B,
                dataPointType: H31.DataPointType.EXPONENTIAL_HISTOGRAM,
                dataPoints: Q.map(([D, G]) => {
                    let F = G.toPointValue(),
                        I = A.type === H31.InstrumentType.GAUGE || A.type === H31.InstrumentType.UP_DOWN_COUNTER || A.type === H31.InstrumentType.OBSERVABLE_GAUGE || A.type === H31.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER;
                    return {
                        attributes: D,
                        startTime: G.startTime,
                        endTime: Z,
                        value: {
                            min: F.hasMinMax ? F.min : void 0,
                            max: F.hasMinMax ? F.max : void 0,
                            sum: !I ? F.sum : void 0,
                            positive: {
                                offset: F.positive.offset,
                                bucketCounts: F.positive.bucketCounts
                            },
                            negative: {
                                offset: F.negative.offset,
                                bucketCounts: F.negative.bucketCounts
                            },
                            count: F.count,
                            scale: F.scale,
                            zeroCount: F.zeroCount
                        }
                    }
                })
            }
        }
    }
    Gj2.ExponentialHistogramAggregator = Dj2
});