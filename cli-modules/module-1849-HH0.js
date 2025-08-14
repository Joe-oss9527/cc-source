var HH0 = E((Me5, i5B) => {
    i5B.exports = function(A, B) {
        if (!B) B = {};
        if (typeof B === "function") B = {
            cmp: B
        };
        var Q = typeof B.cycles === "boolean" ? B.cycles : !1,
            Z = B.cmp && function(G) {
                return function(F) {
                    return function(I, Y) {
                        var W = {
                                key: I,
                                value: F[I]
                            },
                            J = {
                                key: Y,
                                value: F[Y]
                            };
                        return G(W, J)
                    }
                }
            }(B.cmp),
            D = [];
        return function G(F) {
            if (F && F.toJSON && typeof F.toJSON === "function") F = F.toJSON();
            if (F === void 0) return;
            if (typeof F == "number") return isFinite(F) ? "" + F : "null";
            if (typeof F !== "object") return JSON.stringify(F);
            var I, Y;
            if (Array.isArray(F)) {
                Y = "[";
                for (I = 0; I < F.length; I++) {
                    if (I) Y += ",";
                    Y += G(F[I]) || "null"
                }
                return Y + "]"
            }
            if (F === null) return "null";
            if (D.indexOf(F) !== -1) {
                if (Q) return JSON.stringify("__cycle__");
                throw new TypeError("Converting circular structure to JSON")
            }
            var W = D.push(F) - 1,
                J = Object.keys(F).sort(Z && Z(F));
            Y = "";
            for (I = 0; I < J.length; I++) {
                var X = J[I],
                    V = G(F[X]);
                if (!V) continue;
                if (Y) Y += ",";
                Y += JSON.stringify(X) + ":" + V
            }
            return D.splice(W, 1), "{" + Y + "}"
        }(A)
    }
});