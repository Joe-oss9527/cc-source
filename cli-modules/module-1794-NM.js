var NM = E((mi5, $QB) => {
    var wQB = function(A) {
            return typeof A !== "undefined" && A !== null
        },
        BR6 = function(A) {
            return typeof A === "object"
        },
        QR6 = function(A) {
            return Object.prototype.toString.call(A) === "[object Object]"
        },
        ZR6 = function(A) {
            return typeof A === "function"
        },
        DR6 = function(A) {
            return typeof A === "boolean"
        },
        GR6 = function(A) {
            return A instanceof Buffer
        },
        FR6 = function(A) {
            if (wQB(A)) switch (A.constructor) {
                case Uint8Array:
                case Uint8ClampedArray:
                case Int8Array:
                case Uint16Array:
                case Int16Array:
                case Uint32Array:
                case Int32Array:
                case Float32Array:
                case Float64Array:
                    return !0
            }
            return !1
        },
        IR6 = function(A) {
            return A instanceof ArrayBuffer
        },
        YR6 = function(A) {
            return typeof A === "string" && A.length > 0
        },
        WR6 = function(A) {
            return typeof A === "number" && !Number.isNaN(A)
        },
        JR6 = function(A) {
            return Number.isInteger(A)
        },
        XR6 = function(A, B, Q) {
            return A >= B && A <= Q
        },
        VR6 = function(A, B) {
            return B.includes(A)
        },
        KR6 = function(A, B, Q) {
            return new Error(`Expected ${B} for ${A} but received ${Q} of type ${typeof Q}`)
        },
        CR6 = function(A, B) {
            return B.message = A.message, B
        };
    $QB.exports = {
        defined: wQB,
        object: BR6,
        plainObject: QR6,
        fn: ZR6,
        bool: DR6,
        buffer: GR6,
        typedArray: FR6,
        arrayBuffer: IR6,
        string: YR6,
        number: WR6,
        integer: JR6,
        inRange: XR6,
        inArray: VR6,
        invalidParameterError: KR6,
        nativeError: CR6
    }
});