var n12 = E((NF4, n40) => {
    var i12 = Symbol();

    function $F4(A, B, Q) {
        let Z = B[i12];
        if (Z) return B.stat(A, (G, F) => {
            if (G) return Q(G);
            Q(null, F.mtime, Z)
        });
        let D = new Date(Math.ceil(Date.now() / 1000) * 1000 + 5);
        B.utimes(A, D, D, (G) => {
            if (G) return Q(G);
            B.stat(A, (F, I) => {
                if (F) return Q(F);
                let Y = I.mtime.getTime() % 1000 === 0 ? "s" : "ms";
                Object.defineProperty(B, i12, {
                    value: Y
                }), Q(null, I.mtime, Y)
            })
        })
    }

    function qF4(A) {
        let B = Date.now();
        if (A === "s") B = Math.ceil(B / 1000) * 1000;
        return new Date(B)
    }
    NF4.probe = $F4;
    NF4.getMtime = qF4
});