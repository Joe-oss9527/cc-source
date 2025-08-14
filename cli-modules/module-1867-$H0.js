var $H0 = E((de5, f3B) => {
    f3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.schemaPath + B.util.getProperty(Q),
            W = B.errSchemaPath + "/" + Q,
            J = !B.opts.allErrors,
            H, X = "data" + (F || ""),
            V = B.opts.$data && I && I.$data,
            K;
        if (V) D += " var schema" + G + " = " + B.util.getData(I.$data, F, B.dataPathArr) + "; ", K = "schema" + G;
        else K = I;
        if (!(V || typeof I == "number")) throw new Error(Q + " must be number");
        var C = Q == "maxLength" ? ">" : "<";
        if (D += "if ( ", V) D += " (" + K + " !== undefined && typeof " + K + " != 'number') || ";
        if (B.opts.unicode === !1) D += " " + X + ".length ";
        else D += " ucs2length(" + X + ") ";
        D += " " + C + " " + K + ") { ";
        var H = Q,
            z = z || [];
        if (z.push(D), D = "", B.createErrors !== !1) {
            if (D += " { keyword: '" + (H || "_limitLength") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { limit: " + K + " } ", B.opts.messages !== !1) {
                if (D += " , message: 'should NOT be ", Q == "maxLength") D += "longer";
                else D += "shorter";
                if (D += " than ", V) D += "' + " + K + " + '";
                else D += "" + I;
                D += " characters' "
            }
            if (B.opts.verbose) {
                if (D += " , schema:  ", V) D += "validate.schema" + Y;
                else D += "" + I;
                D += "         , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " "
            }
            D += " } "
        } else D += " {} ";
        var $ = D;
        if (D = z.pop(), !B.compositeRule && J)
            if (B.async) D += " throw new ValidationError([" + $ + "]); ";
            else D += " validate.errors = [" + $ + "]; return false; ";
        else D += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (D += "} ", J) D += " else { ";
        return D
    }
});