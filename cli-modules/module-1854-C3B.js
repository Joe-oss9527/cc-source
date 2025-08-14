var C3B = E((Se5, K3B) => {
    K3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.errSchemaPath + "/" + Q,
            W = !B.opts.allErrors,
            J = "data" + (F || ""),
            X = "valid" + G,
            V, K;
        if (I == "#" || I == "#/")
            if (B.isRoot) V = B.async, K = "validate";
            else V = B.root.schema.$async === !0, K = "root.refVal[0]";
        else {
            var C = B.resolveRef(B.baseId, I, B.isRoot);
            if (C === void 0) {
                var H = B.MissingRefError.message(B.baseId, I);
                if (B.opts.missingRefs == "fail") {
                    B.logger.error(H);
                    var z = z || [];
                    if (z.push(D), D = "", B.createErrors !== !1) {
                        if (D += " { keyword: '$ref' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(Y) + " , params: { ref: '" + B.util.escapeQuotes(I) + "' } ", B.opts.messages !== !1) D += " , message: 'can\\'t resolve reference " + B.util.escapeQuotes(I) + "' ";
                        if (B.opts.verbose) D += " , schema: " + B.util.toQuotedString(I) + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + J + " ";
                        D += " } "
                    } else D += " {} ";
                    var $ = D;
                    if (D = z.pop(), !B.compositeRule && W)
                        if (B.async) D += " throw new ValidationError([" + $ + "]); ";
                        else D += " validate.errors = [" + $ + "]; return false; ";
                    else D += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                    if (W) D += " if (false) { "
                } else if (B.opts.missingRefs == "ignore") {
                    if (B.logger.warn(H), W) D += " if (true) { "
                } else throw new B.MissingRefError(B.baseId, I, H)
            } else if (C.inline) {
                var L = B.util.copy(B);
                L.level++;
                var N = "valid" + L.level;
                L.schema = C.schema, L.schemaPath = "", L.errSchemaPath = I;
                var R = B.validate(L).replace(/validate\.schema/g, C.code);
                if (D += " " + R + " ", W) D += " if (" + N + ") { "
            } else V = C.$async === !0 || B.async && C.$async !== !1, K = C.code
        }
        if (K) {
            var z = z || [];
            if (z.push(D), D = "", B.opts.passContext) D += " " + K + ".call(this, ";
            else D += " " + K + "( ";
            if (D += " " + J + ", (dataPath || '')", B.errorPath != '""') D += " + " + B.errorPath;
            var O = F ? "data" + (F - 1 || "") : "parentData",
                P = F ? B.dataPathArr[F] : "parentDataProperty";
            D += " , " + O + " , " + P + ", rootData)  ";
            var j = D;
            if (D = z.pop(), V) {
                if (!B.async) throw new Error("async schema referenced by sync schema");
                if (W) D += " var " + X + "; ";
                if (D += " try { await " + j + "; ", W) D += " " + X + " = true; ";
                if (D += " } catch (e) { if (!(e instanceof ValidationError)) throw e; if (vErrors === null) vErrors = e.errors; else vErrors = vErrors.concat(e.errors); errors = vErrors.length; ", W) D += " " + X + " = false; ";
                if (D += " } ", W) D += " if (" + X + ") { "
            } else if (D += " if (!" + j + ") { if (vErrors === null) vErrors = " + K + ".errors; else vErrors = vErrors.concat(" + K + ".errors); errors = vErrors.length; } ", W) D += " else { "
        }
        return D
    }
});