var rS2 = E((aS2) => {
    Object.defineProperty(aS2, "__esModule", {
        value: !0
    });
    aS2.LogarithmMapping = void 0;
    var Dt = IY0(),
        pS2 = WT1(),
        iS2 = JT1();
    class nS2 {
        _scale;
        _scaleFactor;
        _inverseFactor;
        constructor(A) {
            this._scale = A, this._scaleFactor = pS2.ldexp(Math.LOG2E, A), this._inverseFactor = pS2.ldexp(Math.LN2, -A)
        }
        mapToIndex(A) {
            if (A <= Dt.MIN_VALUE) return this._minNormalLowerBoundaryIndex() - 1;
            if (Dt.getSignificand(A) === 0) return (Dt.getNormalBase2(A) << this._scale) - 1;
            let B = Math.floor(Math.log(A) * this._scaleFactor),
                Q = this._maxNormalLowerBoundaryIndex();
            if (B >= Q) return Q;
            return B
        }
        lowerBoundary(A) {
            let B = this._maxNormalLowerBoundaryIndex();
            if (A >= B) {
                if (A === B) return 2 * Math.exp((A - (1 << this._scale)) / this._scaleFactor);
                throw new iS2.MappingError(`overflow: ${A} is > maximum lower boundary: ${B}`)
            }
            let Q = this._minNormalLowerBoundaryIndex();
            if (A <= Q) {
                if (A === Q) return Dt.MIN_VALUE;
                else if (A === Q - 1) return Math.exp((A + (1 << this._scale)) / this._scaleFactor) / 2;
                throw new iS2.MappingError(`overflow: ${A} is < minimum lower boundary: ${Q}`)
            }
            return Math.exp(A * this._inverseFactor)
        }
        get scale() {
            return this._scale
        }
        _minNormalLowerBoundaryIndex() {
            return Dt.MIN_NORMAL_EXPONENT << this._scale
        }
        _maxNormalLowerBoundaryIndex() {
            return (Dt.MAX_NORMAL_EXPONENT + 1 << this._scale) - 1
        }
    }
    aS2.LogarithmMapping = nS2
});