var A7B = E((oe5, e3B) => {
    e3B.exports = function A(B, Q, Z) {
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
        if ((I || K) && B.opts.uniqueItems !== !1) {
            if (K) D += " var " + V + "; if (" + C + " === false || " + C + " === undefined) " + V + " = true; else if (typeof " + C + " != 'boolean') " + V + " = false; else { ";
            D += " var i = " + X + ".length , " + V + " = true , j; if (i > 1) { ";
            var H = B.schema.items && B.schema.items.type,
                z = Array.isArray(H);
            if (!H || H == "object" || H == "array" || z && (H.indexOf("object") >= 0 || H.indexOf("array") >= 0)) D += " outer: for (;i--;) { for (j = i; j--;) { if (equal(" + X + "[i], " + X + "[j])) { " + V + " = false; break outer; } } } ";
            else {
                D += " var itemIndices = {}, item; for (;i--;) { var item = " + X + "[i]; ";
                var $ = "checkDataType" + (z ? "s" : "");
                if (D += " if (" + B.util[$](H, "item", B.opts.strictNumbers, !0) + ") continue; ", z) D += ` if (typeof item == 'string') item = '"' + item; `;
                D += " if (typeof itemIndices[item] == 'number') { " + V + " = false; j = itemIndices[item]; break; } itemIndices[item] = i; } "
            }
            if (D += " } ", K) D += "  }  ";
            D += " if (!" + V + ") {   ";
            var L = L || [];
            if (L.push(D), D = "", B.createErrors !== !1) {
                if (D += " { keyword: 'uniqueItems' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { i: i, j: j } ", B.opts.messages !== !1) D += " , message: 'should NOT have duplicate items (items ## ' + j + ' and ' + i + ' are identical)' ";
                if (B.opts.verbose) {
                    if (D += " , schema:  ", K) D += "validate.schema" + Y;
                    else D += "" + I;
                    D += "         , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " "
                }
                D += " } "
            } else D += " {} ";
            var N = D;
            if (D = L.pop(), !B.compositeRule && J)
                if (B.async) D += " throw new ValidationError([" + N + "]); ";
                else D += " validate.errors = [" + N + "]; return false; ";
            else D += " var err = " + N + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            if (D += " } ", J) D += " else { "
        } else if (J) D += " if (true) { ";
        return D
    }
});