var lS2 = E((dS2) => {
    Object.defineProperty(dS2, "__esModule", {
        value: !0
    });
    dS2.ExponentMapping = void 0;
    var Zt = IY0(),
        x16 = WT1(),
        uS2 = JT1();
    class mS2 {
        _shift;
        constructor(A) {
            this._shift = -A
        }
        mapToIndex(A) {
            if (A < Zt.MIN_VALUE) return this._minNormalLowerBoundaryIndex();
            let B = Zt.getNormalBase2(A),
                Q = this._rightShift(Zt.getSignificand(A) - 1, Zt.SIGNIFICAND_WIDTH);
            return B + Q >> this._shift
        }
        lowerBoundary(A) {
            let B = this._minNormalLowerBoundaryIndex();
            if (A < B) throw new uS2.MappingError(`underflow: ${A} is < minimum lower boundary: ${B}`);
            let Q = this._maxNormalLowerBoundaryIndex();
            if (A > Q) throw new uS2.MappingError(`overflow: ${A} is > maximum lower boundary: ${Q}`);
            return x16.ldexp(1, A << this._shift)
        }
        get scale() {
            if (this._shift === 0) return 0;
            return -this._shift
        }
        _minNormalLowerBoundaryIndex() {
            let A = Zt.MIN_NORMAL_EXPONENT >> this._shift;
            if (this._shift < 2) A--;
            return A
        }
        _maxNormalLowerBoundaryIndex() {
            return Zt.MAX_NORMAL_EXPONENT >> this._shift
        }
        _rightShift(A, B) {
            return Math.floor(A * Math.pow(2, -B))
        }
    }
    dS2.ExponentMapping = mS2
});