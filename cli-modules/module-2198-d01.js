var d01 = E((Wj3, cbB) => {
    var bS = j4();
    GR();
    j8();
    var JE8 = cbB.exports = bS.hmac = bS.hmac || {};
    JE8.create = function() {
        var A = null,
            B = null,
            Q = null,
            Z = null,
            D = {};
        return D.start = function(G, F) {
            if (G !== null)
                if (typeof G === "string")
                    if (G = G.toLowerCase(), G in bS.md.algorithms) B = bS.md.algorithms[G].create();
                    else throw new Error('Unknown hash algorithm "' + G + '"');
            else B = G;
            if (F === null) F = A;
            else {
                if (typeof F === "string") F = bS.util.createBuffer(F);
                else if (bS.util.isArray(F)) {
                    var I = F;
                    F = bS.util.createBuffer();
                    for (var Y = 0; Y < I.length; ++Y) F.putByte(I[Y])
                }
                var W = F.length();
                if (W > B.blockLength) B.start(), B.update(F.bytes()), F = B.digest();
                Q = bS.util.createBuffer(), Z = bS.util.createBuffer(), W = F.length();
                for (var Y = 0; Y < W; ++Y) {
                    var I = F.at(Y);
                    Q.putByte(54 ^ I), Z.putByte(92 ^ I)
                }
                if (W < B.blockLength) {
                    var I = B.blockLength - W;
                    for (var Y = 0; Y < I; ++Y) Q.putByte(54), Z.putByte(92)
                }
                A = F, Q = Q.bytes(), Z = Z.bytes()
            }
            B.start(), B.update(Q)
        }, D.update = function(G) {
            B.update(G)
        }, D.getMac = function() {
            var G = B.digest().bytes();
            return B.start(), B.update(Z), B.update(G), B.digest()
        }, D.digest = D.getMac, D
    }
});