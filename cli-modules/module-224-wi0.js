var wi0 = E((LT9) => {
    /*!
     * mime-types
     * Copyright(c) 2014 Jonathan Ong
     * Copyright(c) 2015 Douglas Christopher Wilson
     * MIT Licensed
     */
    var ZV1 = Ci0(),
        ET9 = W1("path").extname,
        Hi0 = /^\s*([^;\s]*)(?:;|\s|$)/,
        UT9 = /^text\//i;
    LT9.charset = zi0;
    LT9.charsets = {
        lookup: zi0
    };
    LT9.contentType = wT9;
    LT9.extension = $T9;
    LT9.extensions = Object.create(null);
    LT9.lookup = qT9;
    LT9.types = Object.create(null);
    NT9(LT9.extensions, LT9.types);

    function zi0(A) {
        if (!A || typeof A !== "string") return !1;
        var B = Hi0.exec(A),
            Q = B && ZV1[B[1].toLowerCase()];
        if (Q && Q.charset) return Q.charset;
        if (B && UT9.test(B[1])) return "UTF-8";
        return !1
    }

    function wT9(A) {
        if (!A || typeof A !== "string") return !1;
        var B = A.indexOf("/") === -1 ? LT9.lookup(A) : A;
        if (!B) return !1;
        if (B.indexOf("charset") === -1) {
            var Q = LT9.charset(B);
            if (Q) B += "; charset=" + Q.toLowerCase()
        }
        return B
    }

    function $T9(A) {
        if (!A || typeof A !== "string") return !1;
        var B = Hi0.exec(A),
            Q = B && LT9.extensions[B[1].toLowerCase()];
        if (!Q || !Q.length) return !1;
        return Q[0]
    }

    function qT9(A) {
        if (!A || typeof A !== "string") return !1;
        var B = ET9("x." + A).toLowerCase().substr(1);
        if (!B) return !1;
        return LT9.types[B] || !1
    }

    function NT9(A, B) {
        var Q = ["nginx", "apache", void 0, "iana"];
        Object.keys(ZV1).forEach(function Z(D) {
            var G = ZV1[D],
                F = G.extensions;
            if (!F || !F.length) return;
            A[D] = F;
            for (var I = 0; I < F.length; I++) {
                var Y = F[I];
                if (B[Y]) {
                    var W = Q.indexOf(ZV1[B[Y]].source),
                        J = Q.indexOf(G.source);
                    if (B[Y] !== "application/octet-stream" && (W > J || W === J && B[Y].substr(0, 12) === "application/")) continue
                }
                B[Y] = D
            }
        })
    }
});