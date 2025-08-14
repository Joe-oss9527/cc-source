var d3B = E((pe5, m3B) => {
    m3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.schemaPath + B.util.getProperty(Q),
            W = B.errSchemaPath + "/" + Q,
            J = !B.opts.allErrors,
            X = "data" + (F || ""),
            V = "errs__" + G,
            K = B.util.copy(B);
        K.level++;
        var C = "valid" + K.level;
        if (B.opts.strictKeywords ? typeof I == "object" && Object.keys(I).length > 0 || I === !1 : B.util.schemaHasRules(I, B.RULES.all)) {
            K.schema = I, K.schemaPath = Y, K.errSchemaPath = W, D += " var " + V + " = errors;  ";
            var H = B.compositeRule;
            B.compositeRule = K.compositeRule = !0, K.createErrors = !1;
            var z;
            if (K.opts.allErrors) z = K.opts.allErrors, K.opts.allErrors = !1;
            if (D += " " + B.validate(K) + " ", K.createErrors = !0, z) K.opts.allErrors = z;
            B.compositeRule = K.compositeRule = H, D += " if (" + C + ") {   ";
            var $ = $ || [];
            if ($.push(D), D = "", B.createErrors !== !1) {
                if (D += " { keyword: 'not' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: {} ", B.opts.messages !== !1) D += " , message: 'should NOT be valid' ";
                if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                D += " } "
            } else D += " {} ";
            var L = D;
            if (D = $.pop(), !B.compositeRule && J)
                if (B.async) D += " throw new ValidationError([" + L + "]); ";
                else D += " validate.errors = [" + L + "]; return false; ";
            else D += " var err = " + L + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            if (D += " } else {  errors = " + V + "; if (vErrors !== null) { if (" + V + ") vErrors.length = " + V + "; else vErrors = null; } ", B.opts.allErrors) D += " } "
        } else {
            if (D += "  var err =   ", B.createErrors !== !1) {
                if (D += " { keyword: 'not' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: {} ", B.opts.messages !== !1) D += " , message: 'should NOT be valid' ";
                if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                D += " } "
            } else D += " {} ";
            if (D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", J) D += " if (false) { "
        }
        return D
    }
});