var BGB = E((eDB) => {
    Object.defineProperty(eDB, "__esModule", {
        value: !0
    });
    eDB.convertToBuffer = void 0;
    var uv6 = Jz0(),
        mv6 = typeof Buffer !== "undefined" && Buffer.from ? function(A) {
            return Buffer.from(A, "utf8")
        } : uv6.fromUtf8;

    function dv6(A) {
        if (A instanceof Uint8Array) return A;
        if (typeof A === "string") return mv6(A);
        if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
        return new Uint8Array(A)
    }
    eDB.convertToBuffer = dv6
});