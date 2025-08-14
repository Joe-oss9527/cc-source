var u3B = E((le5, g3B) => {
    g3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.schemaPath + B.util.getProperty(Q),
            W = B.errSchemaPath + "/" + Q,
            J = !B.opts.allErrors,
            X = "data" + (F || ""),
            V = B.opts.$data && I && I.$data,
            K;
        if (V) D += " var schema" + G + " = " + B.util.getData(I.$data, F, B.dataPathArr) + "; ", K = "schema" + G;
        else K = I;
        if (!(V || typeof I == "number")) throw new Error(Q + " must be number");
        if (D += "var division" + G + ";if (", V) D += " " + K + " !== undefined && ( typeof " + K + " != 'number' || ";
        if (D += " (division" + G + " = " + X + " / " + K + ", ", B.opts.multipleOfPrecision) D += " Math.abs(Math.round(division" + G + ") - division" + G + ") > 1e-" + B.opts.multipleOfPrecision + " ";
        else D += " division" + G + " !== parseInt(division" + G + ") ";
        if (D += " ) ", V) D += "  )  ";
        D += " ) {   ";
        var C = C || [];
        if (C.push(D), D = "", B.createErrors !== !1) {
            if (D += " { keyword: 'multipleOf' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { multipleOf: " + K + " } ", B.opts.messages !== !1)
                if (D += " , message: 'should be multiple of ", V) D += "' + " + K;
                else D += "" + K + "'";
            if (B.opts.verbose) {
                if (D += " , schema:  ", V) D += "validate.schema" + Y;
                else D += "" + I;
                D += "         , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " "
            }
            D += " } "
        } else D += " {} ";
        var H = D;
        if (D = C.pop(), !B.compositeRule && J)
            if (B.async) D += " throw new ValidationError([" + H + "]); ";
            else D += " validate.errors = [" + H + "]; return false; ";
        else D += " var err = " + H + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (D += "} ", J) D += " else { ";
        return D
    }
});