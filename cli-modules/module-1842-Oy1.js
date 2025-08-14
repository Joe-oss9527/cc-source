var Oy1 = E((Ee5, y5B) => {
    y5B.exports = function A(B, Q) {
        if (B === Q) return !0;
        if (B && Q && typeof B == "object" && typeof Q == "object") {
            if (B.constructor !== Q.constructor) return !1;
            var Z, D, G;
            if (Array.isArray(B)) {
                if (Z = B.length, Z != Q.length) return !1;
                for (D = Z; D-- !== 0;)
                    if (!A(B[D], Q[D])) return !1;
                return !0
            }
            if (B.constructor === RegExp) return B.source === Q.source && B.flags === Q.flags;
            if (B.valueOf !== Object.prototype.valueOf) return B.valueOf() === Q.valueOf();
            if (B.toString !== Object.prototype.toString) return B.toString() === Q.toString();
            if (G = Object.keys(B), Z = G.length, Z !== Object.keys(Q).length) return !1;
            for (D = Z; D-- !== 0;)
                if (!Object.prototype.hasOwnProperty.call(Q, G[D])) return !1;
            for (D = Z; D-- !== 0;) {
                var F = G[D];
                if (!A(B[F], Q[F])) return !1
            }
            return !0
        }
        return B !== B && Q !== Q
    }
});