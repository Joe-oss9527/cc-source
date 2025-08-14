var SVB = E((TVB) => {
    Object.defineProperty(TVB, "__esModule", {
        value: !0
    });
    TVB.convertToBuffer = void 0;
    var Zp6 = OVB(),
        Dp6 = typeof Buffer !== "undefined" && Buffer.from ? function(A) {
            return Buffer.from(A, "utf8")
        } : Zp6.fromUtf8;

    function Gp6(A) {
        if (A instanceof Uint8Array) return A;
        if (typeof A === "string") return Dp6(A);
        if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
        return new Uint8Array(A)
    }
    TVB.convertToBuffer = Gp6
});