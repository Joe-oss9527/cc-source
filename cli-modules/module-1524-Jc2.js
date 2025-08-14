var Jc2 = E((Yc2) => {
    Object.defineProperty(Yc2, "__esModule", {
        value: !0
    });
    Yc2.BatchObservableResultImpl = Yc2.ObservableResultImpl = void 0;
    var Vt = JQ(),
        Gc2 = P31(),
        ZF6 = kT1();
    class Fc2 {
        _instrumentName;
        _valueType;
        _buffer = new Gc2.AttributeHashMap;
        constructor(A, B) {
            this._instrumentName = A, this._valueType = B
        }
        observe(A, B = {}) {
            if (typeof A !== "number") {
                Vt.diag.warn(`non-number value provided to metric ${this._instrumentName}: ${A}`);
                return
            }
            if (this._valueType === Vt.ValueType.INT && !Number.isInteger(A)) {
                if (Vt.diag.warn(`INT value type cannot accept a floating-point value for ${this._instrumentName}, ignoring the fractional digits.`), A = Math.trunc(A), !Number.isInteger(A)) return
            }
            this._buffer.set(B, A)
        }
    }
    Yc2.ObservableResultImpl = Fc2;
    class Ic2 {
        _buffer = new Map;
        observe(A, B, Q = {}) {
            if (!ZF6.isObservableInstrument(A)) return;
            let Z = this._buffer.get(A);
            if (Z == null) Z = new Gc2.AttributeHashMap, this._buffer.set(A, Z);
            if (typeof B !== "number") {
                Vt.diag.warn(`non-number value provided to metric ${A._descriptor.name}: ${B}`);
                return
            }
            if (A._descriptor.valueType === Vt.ValueType.INT && !Number.isInteger(B)) {
                if (Vt.diag.warn(`INT value type cannot accept a floating-point value for ${A._descriptor.name}, ignoring the fractional digits.`), B = Math.trunc(B), !Number.isInteger(B)) return
            }
            Z.set(Q, B)
        }
    }
    Yc2.BatchObservableResultImpl = Ic2
});