var l3B = E((ie5, c3B) => {
    c3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.schemaPath + B.util.getProperty(Q),
            W = B.errSchemaPath + "/" + Q,
            J = !B.opts.allErrors,
            X = "data" + (F || ""),
            V = "valid" + G,
            K = "errs__" + G,
            C = B.util.copy(B),
            H = "";
        C.level++;
        var z = "valid" + C.level,
            $ = C.baseId,
            L = "prevValid" + G,
            N = "passingSchemas" + G;
        D += "var " + K + " = errors , " + L + " = false , " + V + " = false , " + N + " = null; ";
        var R = B.compositeRule;
        B.compositeRule = C.compositeRule = !0;
        var O = I;
        if (O) {
            var P, j = -1,
                b = O.length - 1;
            while (j < b) {
                if (P = O[j += 1], B.opts.strictKeywords ? typeof P == "object" && Object.keys(P).length > 0 || P === !1 : B.util.schemaHasRules(P, B.RULES.all)) C.schema = P, C.schemaPath = Y + "[" + j + "]", C.errSchemaPath = W + "/" + j, D += "  " + B.validate(C) + " ", C.baseId = $;
                else D += " var " + z + " = true; ";
                if (j) D += " if (" + z + " && " + L + ") { " + V + " = false; " + N + " = [" + N + ", " + j + "]; } else { ", H += "}";
                D += " if (" + z + ") { " + V + " = " + L + " = true; " + N + " = " + j + "; }"
            }
        }
        if (B.compositeRule = C.compositeRule = R, D += "" + H + "if (!" + V + ") {   var err =   ", B.createErrors !== !1) {
            if (D += " { keyword: 'oneOf' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { passingSchemas: " + N + " } ", B.opts.messages !== !1) D += " , message: 'should match exactly one schema in oneOf' ";
            if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
            D += " } "
        } else D += " {} ";
        if (D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !B.compositeRule && J)
            if (B.async) D += " throw new ValidationError(vErrors); ";
            else D += " validate.errors = vErrors; return false; ";
        if (D += "} else {  errors = " + K + "; if (vErrors !== null) { if (" + K + ") vErrors.length = " + K + "; else vErrors = null; }", B.opts.allErrors) D += " } ";
        return D
    }
});