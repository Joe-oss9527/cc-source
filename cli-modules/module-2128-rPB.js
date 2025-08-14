var rPB = E((nX3, sPB) => {
    var zb1 = hN0(),
        iF8 = iPB(),
        iX3 = gN0();

    function nPB(A) {
        return A === void 0 || A === null
    }

    function nF8(A) {
        var B = {};
        for (var Q in A) B[Q] = A[Q];
        return B
    }

    function aPB(A) {
        A = nF8(A || {}), A.whiteList = A.whiteList || zb1.whiteList, A.onAttr = A.onAttr || zb1.onAttr, A.onIgnoreAttr = A.onIgnoreAttr || zb1.onIgnoreAttr, A.safeAttrValue = A.safeAttrValue || zb1.safeAttrValue, this.options = A
    }
    aPB.prototype.process = function(A) {
        if (A = A || "", A = A.toString(), !A) return "";
        var B = this,
            Q = B.options,
            Z = Q.whiteList,
            D = Q.onAttr,
            G = Q.onIgnoreAttr,
            F = Q.safeAttrValue,
            I = iF8(A, function(Y, W, J, X, V) {
                var K = Z[J],
                    C = !1;
                if (K === !0) C = K;
                else if (typeof K === "function") C = K(X);
                else if (K instanceof RegExp) C = K.test(X);
                if (C !== !0) C = !1;
                if (X = F(J, X), !X) return;
                var H = {
                    position: W,
                    sourcePosition: Y,
                    source: V,
                    isWhite: C
                };
                if (C) {
                    var z = D(J, X, H);
                    if (nPB(z)) return J + ":" + X;
                    else return z
                } else {
                    var z = G(J, X, H);
                    if (!nPB(z)) return z
                }
            });
        return I
    };
    sPB.exports = aPB
});