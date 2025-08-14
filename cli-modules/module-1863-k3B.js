var k3B = E((he5, y3B) => {
    y3B.exports = function A(B, Q, Z) {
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
            C = B.util.copy(B);
        C.level++;
        var H = "valid" + C.level,
            z = B.schema.then,
            $ = B.schema.else,
            L = z !== void 0 && (B.opts.strictKeywords ? typeof z == "object" && Object.keys(z).length > 0 || z === !1 : B.util.schemaHasRules(z, B.RULES.all)),
            N = $ !== void 0 && (B.opts.strictKeywords ? typeof $ == "object" && Object.keys($).length > 0 || $ === !1 : B.util.schemaHasRules($, B.RULES.all)),
            R = C.baseId;
        if (L || N) {
            var O;
            C.createErrors = !1, C.schema = I, C.schemaPath = Y, C.errSchemaPath = W, D += " var " + K + " = errors; var " + V + " = true;  ";
            var P = B.compositeRule;
            if (B.compositeRule = C.compositeRule = !0, D += "  " + B.validate(C) + " ", C.baseId = R, C.createErrors = !0, D += "  errors = " + K + "; if (vErrors !== null) { if (" + K + ") vErrors.length = " + K + "; else vErrors = null; }  ", B.compositeRule = C.compositeRule = P, L) {
                if (D += " if (" + H + ") {  ", C.schema = B.schema.then, C.schemaPath = B.schemaPath + ".then", C.errSchemaPath = B.errSchemaPath + "/then", D += "  " + B.validate(C) + " ", C.baseId = R, D += " " + V + " = " + H + "; ", L && N) O = "ifClause" + G, D += " var " + O + " = 'then'; ";
                else O = "'then'";
                if (D += " } ", N) D += " else { "
            } else D += " if (!" + H + ") { ";
            if (N) {
                if (C.schema = B.schema.else, C.schemaPath = B.schemaPath + ".else", C.errSchemaPath = B.errSchemaPath + "/else", D += "  " + B.validate(C) + " ", C.baseId = R, D += " " + V + " = " + H + "; ", L && N) O = "ifClause" + G, D += " var " + O + " = 'else'; ";
                else O = "'else'";
                D += " } "
            }
            if (D += " if (!" + V + ") {   var err =   ", B.createErrors !== !1) {
                if (D += " { keyword: 'if' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { failingKeyword: " + O + " } ", B.opts.messages !== !1) D += ` , message: 'should match "' + ` + O + ` + '" schema' `;
                if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                D += " } "
            } else D += " {} ";
            if (D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !B.compositeRule && J)
                if (B.async) D += " throw new ValidationError(vErrors); ";
                else D += " validate.errors = vErrors; return false; ";
            if (D += " }   ", J) D += " else { "
        } else if (J) D += " if (true) { ";
        return D
    }
});