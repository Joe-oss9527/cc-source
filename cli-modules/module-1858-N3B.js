var N3B = E((_e5, q3B) => {
    q3B.exports = function A(B, Q, Z) {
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
        if (!K) D += " var schema" + G + " = validate.schema" + Y + ";";
        D += "var " + V + " = equal(" + X + ", schema" + G + "); if (!" + V + ") {   ";
        var H = H || [];
        if (H.push(D), D = "", B.createErrors !== !1) {
            if (D += " { keyword: 'const' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { allowedValue: schema" + G + " } ", B.opts.messages !== !1) D += " , message: 'should be equal to constant' ";
            if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
            D += " } "
        } else D += " {} ";
        var z = D;
        if (D = H.pop(), !B.compositeRule && J)
            if (B.async) D += " throw new ValidationError([" + z + "]); ";
            else D += " validate.errors = [" + z + "]; return false; ";
        else D += " var err = " + z + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (D += " }", J) D += " else { ";
        return D
    }
});