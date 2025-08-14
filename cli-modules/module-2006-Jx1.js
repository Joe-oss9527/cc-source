var Jx1 = E((TzB) => {
    function C3(A, B, Q) {
        if (Q.globals) A = Q.globals[A.name];
        return new A(`${Q.context?Q.context:"Value"} ${B}.`)
    }

    function I11(A, B) {
        if (typeof A === "bigint") throw C3(TypeError, "is a BigInt which cannot be converted to a number", B);
        if (!B.globals) return Number(A);
        return B.globals.Number(A)
    }

    function RzB(A) {
        if (A > 0 && A % 1 === 0.5 && (A & 1) === 0 || A < 0 && A % 1 === -0.5 && (A & 1) === 1) return PD1(Math.floor(A));
        return PD1(Math.round(A))
    }

    function Wx1(A) {
        return PD1(Math.trunc(A))
    }

    function MzB(A) {
        return A < 0 ? -1 : 1
    }

    function to6(A, B) {
        let Q = A % B;
        if (MzB(B) !== MzB(Q)) return Q + B;
        return Q
    }

    function PD1(A) {
        return A === 0 ? 0 : A
    }

    function Y11(A, {
        unsigned: B
    }) {
        let Q, Z;
        if (B) Q = 0, Z = 2 ** A - 1;
        else Q = -(2 ** (A - 1)), Z = 2 ** (A - 1) - 1;
        let D = 2 ** A,
            G = 2 ** (A - 1);
        return (F, I = {}) => {
            let Y = I11(F, I);
            if (Y = PD1(Y), I.enforceRange) {
                if (!Number.isFinite(Y)) throw C3(TypeError, "is not a finite number", I);
                if (Y = Wx1(Y), Y < Q || Y > Z) throw C3(TypeError, `is outside the accepted range of ${Q} to ${Z}, inclusive`, I);
                return Y
            }
            if (!Number.isNaN(Y) && I.clamp) return Y = Math.min(Math.max(Y, Q), Z), Y = RzB(Y), Y;
            if (!Number.isFinite(Y) || Y === 0) return 0;
            if (Y = Wx1(Y), Y >= Q && Y <= Z) return Y;
            if (Y = to6(Y, D), !B && Y >= G) return Y - D;
            return Y
        }
    }

    function OzB(A, {
        unsigned: B
    }) {
        let Q = Number.MAX_SAFE_INTEGER,
            Z = B ? 0 : Number.MIN_SAFE_INTEGER,
            D = B ? BigInt.asUintN : BigInt.asIntN;
        return (G, F = {}) => {
            let I = I11(G, F);
            if (I = PD1(I), F.enforceRange) {
                if (!Number.isFinite(I)) throw C3(TypeError, "is not a finite number", F);
                if (I = Wx1(I), I < Z || I > Q) throw C3(TypeError, `is outside the accepted range of ${Z} to ${Q}, inclusive`, F);
                return I
            }
            if (!Number.isNaN(I) && F.clamp) return I = Math.min(Math.max(I, Z), Q), I = RzB(I), I;
            if (!Number.isFinite(I) || I === 0) return 0;
            let Y = BigInt(Wx1(I));
            return Y = D(A, Y), Number(Y)
        }
    }
    TzB.any = (A) => {
        return A
    };
    TzB.undefined = () => {
        return
    };
    TzB.boolean = (A) => {
        return Boolean(A)
    };
    TzB.byte = Y11(8, {
        unsigned: !1
    });
    TzB.octet = Y11(8, {
        unsigned: !0
    });
    TzB.short = Y11(16, {
        unsigned: !1
    });
    TzB["unsigned short"] = Y11(16, {
        unsigned: !0
    });
    TzB.long = Y11(32, {
        unsigned: !1
    });
    TzB["unsigned long"] = Y11(32, {
        unsigned: !0
    });
    TzB["long long"] = OzB(64, {
        unsigned: !1
    });
    TzB["unsigned long long"] = OzB(64, {
        unsigned: !0
    });
    TzB.double = (A, B = {}) => {
        let Q = I11(A, B);
        if (!Number.isFinite(Q)) throw C3(TypeError, "is not a finite floating-point value", B);
        return Q
    };
    TzB["unrestricted double"] = (A, B = {}) => {
        return I11(A, B)
    };
    TzB.float = (A, B = {}) => {
        let Q = I11(A, B);
        if (!Number.isFinite(Q)) throw C3(TypeError, "is not a finite floating-point value", B);
        if (Object.is(Q, -0)) return Q;
        let Z = Math.fround(Q);
        if (!Number.isFinite(Z)) throw C3(TypeError, "is outside the range of a single-precision floating-point value", B);
        return Z
    };
    TzB["unrestricted float"] = (A, B = {}) => {
        let Q = I11(A, B);
        if (isNaN(Q)) return Q;
        if (Object.is(Q, -0)) return Q;
        return Math.fround(Q)
    };
    TzB.DOMString = (A, B = {}) => {
        if (B.treatNullAsEmptyString && A === null) return "";
        if (typeof A === "symbol") throw C3(TypeError, "is a symbol, which cannot be converted to a string", B);
        return (B.globals ? B.globals.String : String)(A)
    };
    TzB.ByteString = (A, B = {}) => {
        let Q = TzB.DOMString(A, B),
            Z;
        for (let D = 0;
            (Z = Q.codePointAt(D)) !== void 0; ++D)
            if (Z > 255) throw C3(TypeError, "is not a valid ByteString", B);
        return Q
    };
    TzB.USVString = (A, B = {}) => {
        let Q = TzB.DOMString(A, B),
            Z = Q.length,
            D = [];
        for (let G = 0; G < Z; ++G) {
            let F = Q.charCodeAt(G);
            if (F < 55296 || F > 57343) D.push(String.fromCodePoint(F));
            else if (56320 <= F && F <= 57343) D.push(String.fromCodePoint(65533));
            else if (G === Z - 1) D.push(String.fromCodePoint(65533));
            else {
                let I = Q.charCodeAt(G + 1);
                if (56320 <= I && I <= 57343) {
                    let Y = F & 1023,
                        W = I & 1023;
                    D.push(String.fromCodePoint(65536 + 1024 * Y + W)), ++G
                } else D.push(String.fromCodePoint(65533))
            }
        }
        return D.join("")
    };
    TzB.object = (A, B = {}) => {
        if (A === null || typeof A !== "object" && typeof A !== "function") throw C3(TypeError, "is not an object", B);
        return A
    };
    var eo6 = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get,
        At6 = typeof SharedArrayBuffer === "function" ? Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, "byteLength").get : null;

    function $U0(A) {
        try {
            return eo6.call(A), !0
        } catch {
            return !1
        }
    }

    function G11(A) {
        try {
            return At6.call(A), !0
        } catch {
            return !1
        }
    }

    function F11(A) {
        try {
            return new Uint8Array(A), !1
        } catch {
            return !0
        }
    }
    TzB.ArrayBuffer = (A, B = {}) => {
        if (!$U0(A)) {
            if (B.allowShared && !G11(A)) throw C3(TypeError, "is not an ArrayBuffer or SharedArrayBuffer", B);
            throw C3(TypeError, "is not an ArrayBuffer", B)
        }
        if (F11(A)) throw C3(TypeError, "is a detached ArrayBuffer", B);
        return A
    };
    var Bt6 = Object.getOwnPropertyDescriptor(DataView.prototype, "byteLength").get;
    TzB.DataView = (A, B = {}) => {
        try {
            Bt6.call(A)
        } catch (Q) {
            throw C3(TypeError, "is not a DataView", B)
        }
        if (!B.allowShared && G11(A.buffer)) throw C3(TypeError, "is backed by a SharedArrayBuffer, which is not allowed", B);
        if (F11(A.buffer)) throw C3(TypeError, "is backed by a detached ArrayBuffer", B);
        return A
    };
    var Qt6 = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array).prototype, Symbol.toStringTag).get;
    [Int8Array, Int16Array, Int32Array, Uint8Array, Uint16Array, Uint32Array, Uint8ClampedArray, Float32Array, Float64Array].forEach((A) => {
        let {
            name: B
        } = A, Q = /^[AEIOU]/u.test(B) ? "an" : "a";
        TzB[B] = (Z, D = {}) => {
            if (!ArrayBuffer.isView(Z) || Qt6.call(Z) !== B) throw C3(TypeError, `is not ${Q} ${B} object`, D);
            if (!D.allowShared && G11(Z.buffer)) throw C3(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", D);
            if (F11(Z.buffer)) throw C3(TypeError, "is a view on a detached ArrayBuffer", D);
            return Z
        }
    });
    TzB.ArrayBufferView = (A, B = {}) => {
        if (!ArrayBuffer.isView(A)) throw C3(TypeError, "is not a view on an ArrayBuffer or SharedArrayBuffer", B);
        if (!B.allowShared && G11(A.buffer)) throw C3(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", B);
        if (F11(A.buffer)) throw C3(TypeError, "is a view on a detached ArrayBuffer", B);
        return A
    };
    TzB.BufferSource = (A, B = {}) => {
        if (ArrayBuffer.isView(A)) {
            if (!B.allowShared && G11(A.buffer)) throw C3(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", B);
            if (F11(A.buffer)) throw C3(TypeError, "is a view on a detached ArrayBuffer", B);
            return A
        }
        if (!B.allowShared && !$U0(A)) throw C3(TypeError, "is not an ArrayBuffer or a view on one", B);
        if (B.allowShared && !G11(A) && !$U0(A)) throw C3(TypeError, "is not an ArrayBuffer, SharedArrayBuffer, or a view on one", B);
        if (F11(A)) throw C3(TypeError, "is a detached ArrayBuffer", B);
        return A
    };
    TzB.DOMTimeStamp = TzB["unsigned long long"]
});