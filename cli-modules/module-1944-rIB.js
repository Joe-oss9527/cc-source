var rIB = E((aIB) => {
    Object.defineProperty(aIB, "__esModule", {
        value: !0
    });
    aIB.convertToBuffer = void 0;
    var Kg6 = Jz0(),
        Cg6 = typeof Buffer !== "undefined" && Buffer.from ? function(A) {
            return Buffer.from(A, "utf8")
        } : Kg6.fromUtf8;

    function Hg6(A) {
        if (A instanceof Uint8Array) return A;
        if (typeof A === "string") return Cg6(A);
        if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
        return new Uint8Array(A)
    }
    aIB.convertToBuffer = Hg6
});