var x3B = E((ge5, _3B) => {
    _3B.exports = function A(B, Q, Z) {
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
            R = B.baseId;
        if (D += "var " + K + " = errors;var " + V + ";", Array.isArray(I)) {
            var O = B.schema.additionalItems;
            if (O === !1) {
                D += " " + V + " = " + X + ".length <= " + I.length + "; ";
                var P = W;
                W = B.errSchemaPath + "/additionalItems", D += "  if (!" + V + ") {   ";
                var j = j || [];
                if (j.push(D), D = "", B.createErrors !== !1) {
                    if (D += " { keyword: 'additionalItems' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { limit: " + I.length + " } ", B.opts.messages !== !1) D += " , message: 'should NOT have more than " + I.length + " items' ";
                    if (B.opts.verbose) D += " , schema: false , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                    D += " } "
                } else D += " {} ";
                var b = D;
                if (D = j.pop(), !B.compositeRule && J)
                    if (B.async) D += " throw new ValidationError([" + b + "]); ";
                    else D += " validate.errors = [" + b + "]; return false; ";
                else D += " var err = " + b + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                if (D += " } ", W = P, J) H += "}", D += " else { "
            }
            var y = I;
            if (y) {
                var c, h = -1,
                    a = y.length - 1;
                while (h < a)
                    if (c = y[h += 1], B.opts.strictKeywords ? typeof c == "object" && Object.keys(c).length > 0 || c === !1 : B.util.schemaHasRules(c, B.RULES.all)) {
                        D += " " + z + " = true; if (" + X + ".length > " + h + ") { ";
                        var n = X + "[" + h + "]";
                        C.schema = c, C.schemaPath = Y + "[" + h + "]", C.errSchemaPath = W + "/" + h, C.errorPath = B.util.getPathExpr(B.errorPath, h, B.opts.jsonPointers, !0), C.dataPathArr[L] = h;
                        var k = B.validate(C);
                        if (C.baseId = R, B.util.varOccurences(k, N) < 2) D += " " + B.util.varReplace(k, N, n) + " ";
                        else D += " var " + N + " = " + n + "; " + k + " ";
                        if (D += " }  ", J) D += " if (" + z + ") { ", H += "}"
                    }
            }
            if (typeof O == "object" && (B.opts.strictKeywords ? typeof O == "object" && Object.keys(O).length > 0 || O === !1 : B.util.schemaHasRules(O, B.RULES.all))) {
                C.schema = O, C.schemaPath = B.schemaPath + ".additionalItems", C.errSchemaPath = B.errSchemaPath + "/additionalItems", D += " " + z + " = true; if (" + X + ".length > " + I.length + ") {  for (var " + $ + " = " + I.length + "; " + $ + " < " + X + ".length; " + $ + "++) { ", C.errorPath = B.util.getPathExpr(B.errorPath, $, B.opts.jsonPointers, !0);
                var n = X + "[" + $ + "]";
                C.dataPathArr[L] = $;
                var k = B.validate(C);
                if (C.baseId = R, B.util.varOccurences(k, N) < 2) D += " " + B.util.varReplace(k, N, n) + " ";
                else D += " var " + N + " = " + n + "; " + k + " ";
                if (J) D += " if (!" + z + ") break; ";
                if (D += " } }  ", J) D += " if (" + z + ") { ", H += "}"
            }
        } else if (B.opts.strictKeywords ? typeof I == "object" && Object.keys(I).length > 0 || I === !1 : B.util.schemaHasRules(I, B.RULES.all)) {
            C.schema = I, C.schemaPath = Y, C.errSchemaPath = W, D += "  for (var " + $ + " = 0; " + $ + " < " + X + ".length; " + $ + "++) { ", C.errorPath = B.util.getPathExpr(B.errorPath, $, B.opts.jsonPointers, !0);
            var n = X + "[" + $ + "]";
            C.dataPathArr[L] = $;
            var k = B.validate(C);
            if (C.baseId = R, B.util.varOccurences(k, N) < 2) D += " " + B.util.varReplace(k, N, n) + " ";
            else D += " var " + N + " = " + n + "; " + k + " ";
            if (J) D += " if (!" + z + ") break; ";
            D += " }"
        }
        if (J) D += " " + H + " if (" + K + " == errors) {";
        return D
    }
});