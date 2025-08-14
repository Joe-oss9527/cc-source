var z3B = E((je5, H3B) => {
    H3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.schema[Q],
            F = B.schemaPath + B.util.getProperty(Q),
            I = B.errSchemaPath + "/" + Q,
            Y = !B.opts.allErrors,
            W = B.util.copy(B),
            J = "";
        W.level++;
        var X = "valid" + W.level,
            V = W.baseId,
            K = !0,
            C = G;
        if (C) {
            var H, z = -1,
                $ = C.length - 1;
            while (z < $)
                if (H = C[z += 1], B.opts.strictKeywords ? typeof H == "object" && Object.keys(H).length > 0 || H === !1 : B.util.schemaHasRules(H, B.RULES.all)) {
                    if (K = !1, W.schema = H, W.schemaPath = F + "[" + z + "]", W.errSchemaPath = I + "/" + z, D += "  " + B.validate(W) + " ", W.baseId = V, Y) D += " if (" + X + ") { ", J += "}"
                }
        }
        if (Y)
            if (K) D += " if (true) { ";
            else D += " " + J.slice(0, -1) + " ";
        return D
    }
});