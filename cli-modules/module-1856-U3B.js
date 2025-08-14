var U3B = E((ye5, E3B) => {
    E3B.exports = function A(B, Q, Z) {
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
            $ = I.every(function(b) {
                return B.opts.strictKeywords ? typeof b == "object" && Object.keys(b).length > 0 || b === !1 : B.util.schemaHasRules(b, B.RULES.all)
            });
        if ($) {
            var L = C.baseId;
            D += " var " + K + " = errors; var " + V + " = false;  ";
            var N = B.compositeRule;
            B.compositeRule = C.compositeRule = !0;
            var R = I;
            if (R) {
                var O, P = -1,
                    j = R.length - 1;
                while (P < j) O = R[P += 1], C.schema = O, C.schemaPath = Y + "[" + P + "]", C.errSchemaPath = W + "/" + P, D += "  " + B.validate(C) + " ", C.baseId = L, D += " " + V + " = " + V + " || " + z + "; if (!" + V + ") { ", H += "}"
            }
            if (B.compositeRule = C.compositeRule = N, D += " " + H + " if (!" + V + ") {   var err =   ", B.createErrors !== !1) {
                if (D += " { keyword: 'anyOf' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: {} ", B.opts.messages !== !1) D += " , message: 'should match some schema in anyOf' ";
                if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                D += " } "
            } else D += " {} ";
            if (D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !B.compositeRule && J)
                if (B.async) D += " throw new ValidationError(vErrors); ";
                else D += " validate.errors = vErrors; return false; ";
            if (D += " } else {  errors = " + K + "; if (vErrors !== null) { if (" + K + ") vErrors.length = " + K + "; else vErrors = null; } ", B.opts.allErrors) D += " } "
        } else if (J) D += " if (true) { ";
        return D
    }
});