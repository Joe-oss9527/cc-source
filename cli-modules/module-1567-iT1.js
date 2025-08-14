var iT1 = E((mp2) => {
    Object.defineProperty(mp2, "__esModule", {
        value: !0
    });
    mp2.getOtlpEncoder = mp2.encodeAsString = mp2.encodeAsLongBits = mp2.toLongBits = mp2.hrTimeToNanos = void 0;
    var mI6 = b3(),
        OW0 = bp2();

    function TW0(A) {
        let B = BigInt(1e9);
        return BigInt(A[0]) * B + BigInt(A[1])
    }
    mp2.hrTimeToNanos = TW0;

    function hp2(A) {
        let B = Number(BigInt.asUintN(32, A)),
            Q = Number(BigInt.asUintN(32, A >> BigInt(32)));
        return {
            low: B,
            high: Q
        }
    }
    mp2.toLongBits = hp2;

    function PW0(A) {
        let B = TW0(A);
        return hp2(B)
    }
    mp2.encodeAsLongBits = PW0;

    function gp2(A) {
        return TW0(A).toString()
    }
    mp2.encodeAsString = gp2;
    var dI6 = typeof BigInt !== "undefined" ? gp2 : mI6.hrTimeToNanoseconds;

    function fp2(A) {
        return A
    }

    function up2(A) {
        if (A === void 0) return;
        return OW0.hexToBinary(A)
    }
    var cI6 = {
        encodeHrTime: PW0,
        encodeSpanContext: OW0.hexToBinary,
        encodeOptionalSpanContext: up2
    };

    function lI6(A) {
        if (A === void 0) return cI6;
        let B = A.useLongBits ?? !0,
            Q = A.useHex ?? !1;
        return {
            encodeHrTime: B ? PW0 : dI6,
            encodeSpanContext: Q ? fp2 : OW0.hexToBinary,
            encodeOptionalSpanContext: Q ? fp2 : up2
        }
    }
    mp2.getOtlpEncoder = lI6
});