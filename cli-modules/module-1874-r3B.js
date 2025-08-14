var r3B = E((se5, s3B) => {
    s3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.schemaPath + B.util.getProperty(Q),
            W = B.errSchemaPath + "/" + Q,
            J = !B.opts.allErrors,
            X = "data" + (F || ""),
            V = "errs__" + G,
            K = B.util.copy(B),
            C = "";
        K.level++;
        var H = "valid" + K.level;
        if (D += "var " + V + " = errors;", B.opts.strictKeywords ? typeof I == "object" && Object.keys(I).length > 0 || I === !1 : B.util.schemaHasRules(I, B.RULES.all)) {
            K.schema = I, K.schemaPath = Y, K.errSchemaPath = W;
            var z = "key" + G,
                $ = "idx" + G,
                L = "i" + G,
                N = "' + " + z + " + '",
                R = K.dataLevel = B.dataLevel + 1,
                O = "data" + R,
                P = "dataProperties" + G,
                j = B.opts.ownProperties,
                b = B.baseId;
            if (j) D += " var " + P + " = undefined; ";
            if (j) D += " " + P + " = " + P + " || Object.keys(" + X + "); for (var " + $ + "=0; " + $ + "<" + P + ".length; " + $ + "++) { var " + z + " = " + P + "[" + $ + "]; ";
            else D += " for (var " + z + " in " + X + ") { ";
            D += " var startErrs" + G + " = errors; ";
            var y = z,
                c = B.compositeRule;
            B.compositeRule = K.compositeRule = !0;
            var h = B.validate(K);
            if (K.baseId = b, B.util.varOccurences(h, O) < 2) D += " " + B.util.varReplace(h, O, y) + " ";
            else D += " var " + O + " = " + y + "; " + h + " ";
            if (B.compositeRule = K.compositeRule = c, D += " if (!" + H + ") { for (var " + L + "=startErrs" + G + "; " + L + "<errors; " + L + "++) { vErrors[" + L + "].propertyName = " + z + "; }   var err =   ", B.createErrors !== !1) {
                if (D += " { keyword: 'propertyNames' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { propertyName: '" + N + "' } ", B.opts.messages !== !1) D += " , message: 'property name \\'" + N + "\\' is invalid' ";
                if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                D += " } "
            } else D += " {} ";
            if (D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !B.compositeRule && J)
                if (B.async) D += " throw new ValidationError(vErrors); ";
                else D += " validate.errors = vErrors; return false; ";
            if (J) D += " break; ";
            D += " } }"
        }
        if (J) D += " " + C + " if (" + V + " == errors) {";
        return D
    }
});