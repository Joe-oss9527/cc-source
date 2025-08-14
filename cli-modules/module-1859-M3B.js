var M3B = E((xe5, L3B) => {
    L3B.exports = function A(B, Q, Z) {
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
            $ = "i" + G,
            L = C.dataLevel = B.dataLevel + 1,
            N = "data" + L,
            R = B.baseId,
            O = B.opts.strictKeywords ? typeof I == "object" && Object.keys(I).length > 0 || I === !1 : B.util.schemaHasRules(I, B.RULES.all);
        if (D += "var " + K + " = errors;var " + V + ";", O) {
            var P = B.compositeRule;
            B.compositeRule = C.compositeRule = !0, C.schema = I, C.schemaPath = Y, C.errSchemaPath = W, D += " var " + z + " = false; for (var " + $ + " = 0; " + $ + " < " + X + ".length; " + $ + "++) { ", C.errorPath = B.util.getPathExpr(B.errorPath, $, B.opts.jsonPointers, !0);
            var j = X + "[" + $ + "]";
            C.dataPathArr[L] = $;
            var b = B.validate(C);
            if (C.baseId = R, B.util.varOccurences(b, N) < 2) D += " " + B.util.varReplace(b, N, j) + " ";
            else D += " var " + N + " = " + j + "; " + b + " ";
            D += " if (" + z + ") break; }  ", B.compositeRule = C.compositeRule = P, D += " " + H + " if (!" + z + ") {"
        } else D += " if (" + X + ".length == 0) {";
        var y = y || [];
        if (y.push(D), D = "", B.createErrors !== !1) {
            if (D += " { keyword: 'contains' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: {} ", B.opts.messages !== !1) D += " , message: 'should contain a valid item' ";
            if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
            D += " } "
        } else D += " {} ";
        var c = D;
        if (D = y.pop(), !B.compositeRule && J)
            if (B.async) D += " throw new ValidationError([" + c + "]); ";
            else D += " validate.errors = [" + c + "]; return false; ";
        else D += " var err = " + c + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (D += " } else { ", O) D += "  errors = " + K + "; if (vErrors !== null) { if (" + K + ") vErrors.length = " + K + "; else vErrors = null; } ";
        if (B.opts.allErrors) D += " } ";
        return D
    }
});