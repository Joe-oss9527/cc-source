var w1A = E((U1A) => {
    Object.defineProperty(U1A, "__esModule", {
        value: !0
    });
    U1A.createChecksumStream = ff9;
    var xf9 = Cy(),
        vf9 = Vn1(),
        bf9 = E1A();

    function ff9(A) {
        if (typeof ReadableStream === "function" && xf9.isReadableStream(A.source)) return bf9.createChecksumStream(A);
        return new vf9.ChecksumStream(A)
    }
});