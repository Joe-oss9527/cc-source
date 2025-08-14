var Zr2 = E((Qr2) => {
    var TJ0 = Qr2,
        Br2 = TJ0.isAbsolute = function A(B) {
            return /^(?:\/|\w+:)/.test(B)
        },
        OJ0 = TJ0.normalize = function A(B) {
            B = B.replace(/\\/g, "/").replace(/\/{2,}/g, "/");
            var Q = B.split("/"),
                Z = Br2(B),
                D = "";
            if (Z) D = Q.shift() + "/";
            for (var G = 0; G < Q.length;)
                if (Q[G] === "..")
                    if (G > 0 && Q[G - 1] !== "..") Q.splice(--G, 2);
                    else if (Z) Q.splice(G, 1);
            else ++G;
            else if (Q[G] === ".") Q.splice(G, 1);
            else ++G;
            return D + Q.join("/")
        };
    TJ0.resolve = function A(B, Q, Z) {
        if (!Z) Q = OJ0(Q);
        if (Br2(Q)) return Q;
        if (!Z) B = OJ0(B);
        return (B = B.replace(/(?:\/|^)[^/]+$/, "")).length ? OJ0(B + "/" + Q) : Q
    }
});