var P3B = E((be5, T3B) => {
    T3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.schemaPath + B.util.getProperty(Q),
            W = B.errSchemaPath + "/" + Q,
            J = !B.opts.allErrors,
            X = "data" + (F || ""),
            V = "valid" + G,
            K = B.opts.$data && I && I.$data,
            C;
        if (K) D += " var schema" + G + " = " + B.util.getData(I.$data, F, B.dataPathArr) + "; ", C = "schema" + G;
        else C = I;
        var H = "i" + G,
            z = "schema" + G;
        if (!K) D += " var " + z + " = validate.schema" + Y + ";";
        if (D += "var " + V + ";", K) D += " if (schema" + G + " === undefined) " + V + " = true; else if (!Array.isArray(schema" + G + ")) " + V + " = false; else {";
        if (D += "" + V + " = false;for (var " + H + "=0; " + H + "<" + z + ".length; " + H + "++) if (equal(" + X + ", " + z + "[" + H + "])) { " + V + " = true; break; }", K) D += "  }  ";
        D += " if (!" + V + ") {   ";
        var $ = $ || [];
        if ($.push(D), D = "", B.createErrors !== !1) {
            if (D += " { keyword: 'enum' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { allowedValues: schema" + G + " } ", B.opts.messages !== !1) D += " , message: 'should be equal to one of the allowed values' ";
            if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
            D += " } "
        } else D += " {} ";
        var L = D;
        if (D = $.pop(), !B.compositeRule && J)
            if (B.async) D += " throw new ValidationError([" + L + "]); ";
            else D += " validate.errors = [" + L + "]; return false; ";
        else D += " var err = " + L + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (D += " }", J) D += " else { ";
        return D
    }
});