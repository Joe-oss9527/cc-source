var UH0 = E((ue5, v3B) => {
    v3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.schemaPath + B.util.getProperty(Q),
            W = B.errSchemaPath + "/" + Q,
            J = !B.opts.allErrors,
            R, X = "data" + (F || ""),
            V = B.opts.$data && I && I.$data,
            K;
        if (V) D += " var schema" + G + " = " + B.util.getData(I.$data, F, B.dataPathArr) + "; ", K = "schema" + G;
        else K = I;
        var C = Q == "maximum",
            H = C ? "exclusiveMaximum" : "exclusiveMinimum",
            z = B.schema[H],
            $ = B.opts.$data && z && z.$data,
            L = C ? "<" : ">",
            N = C ? ">" : "<",
            R = void 0;
        if (!(V || typeof I == "number" || I === void 0)) throw new Error(Q + " must be number");
        if (!($ || z === void 0 || typeof z == "number" || typeof z == "boolean")) throw new Error(H + " must be number or boolean");
        if ($) {
            var O = B.util.getData(z.$data, F, B.dataPathArr),
                P = "exclusive" + G,
                j = "exclType" + G,
                b = "exclIsNumber" + G,
                y = "op" + G,
                c = "' + " + y + " + '";
            D += " var schemaExcl" + G + " = " + O + "; ", O = "schemaExcl" + G, D += " var " + P + "; var " + j + " = typeof " + O + "; if (" + j + " != 'boolean' && " + j + " != 'undefined' && " + j + " != 'number') { ";
            var R = H,
                h = h || [];
            if (h.push(D), D = "", B.createErrors !== !1) {
                if (D += " { keyword: '" + (R || "_exclusiveLimit") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: {} ", B.opts.messages !== !1) D += " , message: '" + H + " should be boolean' ";
                if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                D += " } "
            } else D += " {} ";
            var a = D;
            if (D = h.pop(), !B.compositeRule && J)
                if (B.async) D += " throw new ValidationError([" + a + "]); ";
                else D += " validate.errors = [" + a + "]; return false; ";
            else D += " var err = " + a + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            if (D += " } else if ( ", V) D += " (" + K + " !== undefined && typeof " + K + " != 'number') || ";
            if (D += " " + j + " == 'number' ? ( (" + P + " = " + K + " === undefined || " + O + " " + L + "= " + K + ") ? " + X + " " + N + "= " + O + " : " + X + " " + N + " " + K + " ) : ( (" + P + " = " + O + " === true) ? " + X + " " + N + "= " + K + " : " + X + " " + N + " " + K + " ) || " + X + " !== " + X + ") { var op" + G + " = " + P + " ? '" + L + "' : '" + L + "='; ", I === void 0) R = H, W = B.errSchemaPath + "/" + H, K = O, V = $
        } else {
            var b = typeof z == "number",
                c = L;
            if (b && V) {
                var y = "'" + c + "'";
                if (D += " if ( ", V) D += " (" + K + " !== undefined && typeof " + K + " != 'number') || ";
                D += " ( " + K + " === undefined || " + z + " " + L + "= " + K + " ? " + X + " " + N + "= " + z + " : " + X + " " + N + " " + K + " ) || " + X + " !== " + X + ") { "
            } else {
                if (b && I === void 0) P = !0, R = H, W = B.errSchemaPath + "/" + H, K = z, N += "=";
                else {
                    if (b) K = Math[C ? "min" : "max"](z, I);
                    if (z === (b ? K : !0)) P = !0, R = H, W = B.errSchemaPath + "/" + H, N += "=";
                    else P = !1, c += "="
                }
                var y = "'" + c + "'";
                if (D += " if ( ", V) D += " (" + K + " !== undefined && typeof " + K + " != 'number') || ";
                D += " " + X + " " + N + " " + K + " || " + X + " !== " + X + ") { "
            }
        }
        R = R || Q;
        var h = h || [];
        if (h.push(D), D = "", B.createErrors !== !1) {
            if (D += " { keyword: '" + (R || "_limit") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { comparison: " + y + ", limit: " + K + ", exclusive: " + P + " } ", B.opts.messages !== !1)
                if (D += " , message: 'should be " + c + " ", V) D += "' + " + K;
                else D += "" + K + "'";
            if (B.opts.verbose) {
                if (D += " , schema:  ", V) D += "validate.schema" + Y;
                else D += "" + I;
                D += "         , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " "
            }
            D += " } "
        } else D += " {} ";
        var a = D;
        if (D = h.pop(), !B.compositeRule && J)
            if (B.async) D += " throw new ValidationError([" + a + "]); ";
            else D += " validate.errors = [" + a + "]; return false; ";
        else D += " var err = " + a + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (D += " } ", J) D += " else { ";
        return D
    }
});