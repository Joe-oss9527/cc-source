var i3B = E((ne5, p3B) => {
    p3B.exports = function A(B, Q, Z) {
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
        var C = V ? "(new RegExp(" + K + "))" : B.usePattern(I);
        if (D += "if ( ", V) D += " (" + K + " !== undefined && typeof " + K + " != 'string') || ";
        D += " !" + C + ".test(" + X + ") ) {   ";
        var H = H || [];
        if (H.push(D), D = "", B.createErrors !== !1) {
            if (D += " { keyword: 'pattern' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { pattern:  ", V) D += "" + K;
            else D += "" + B.util.toQuotedString(I);
            if (D += "  } ", B.opts.messages !== !1) {
                if (D += ` , message: 'should match pattern "`, V) D += "' + " + K + " + '";
                else D += "" + B.util.escapeQuotes(I);
                D += `"' `
            }
            if (B.opts.verbose) {
                if (D += " , schema:  ", V) D += "validate.schema" + Y;
                else D += "" + B.util.toQuotedString(I);
                D += "         , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " "
            }
            D += " } "
        } else D += " {} ";
        var z = D;
        if (D = H.pop(), !B.compositeRule && J)
            if (B.async) D += " throw new ValidationError([" + z + "]); ";
            else D += " validate.errors = [" + z + "]; return false; ";
        else D += " var err = " + z + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (D += "} ", J) D += " else { ";
        return D
    }
});