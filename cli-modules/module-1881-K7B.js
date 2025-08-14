var K7B = E((Q13, V7B) => {
    V7B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.schemaPath + B.util.getProperty(Q),
            W = B.errSchemaPath + "/" + Q,
            J = !B.opts.allErrors,
            X, V = "data" + (F || ""),
            K = "valid" + G,
            C = "errs__" + G,
            H = B.opts.$data && I && I.$data,
            z;
        if (H) D += " var schema" + G + " = " + B.util.getData(I.$data, F, B.dataPathArr) + "; ", z = "schema" + G;
        else z = I;
        var $ = this,
            L = "definition" + G,
            N = $.definition,
            R = "",
            O, P, j, b, y;
        if (H && N.$data) {
            y = "keywordValidate" + G;
            var c = N.validateSchema;
            D += " var " + L + " = RULES.custom['" + Q + "'].definition; var " + y + " = " + L + ".validate;"
        } else {
            if (b = B.useCustomRule($, I, B.schema, B), !b) return;
            z = "validate.schema" + Y, y = b.code, O = N.compile, P = N.inline, j = N.macro
        }
        var h = y + ".errors",
            a = "i" + G,
            n = "ruleErr" + G,
            k = N.async;
        if (k && !B.async) throw new Error("async keyword in sync schema");
        if (!(P || j)) D += "" + h + " = null;";
        if (D += "var " + C + " = errors;var " + K + ";", H && N.$data) {
            if (R += "}", D += " if (" + z + " === undefined) { " + K + " = true; } else { ", c) R += "}", D += " " + K + " = " + L + ".validateSchema(" + z + "); if (" + K + ") { "
        }
        if (P)
            if (N.statements) D += " " + b.validate + " ";
            else D += " " + K + " = " + b.validate + "; ";
        else if (j) {
            var e = B.util.copy(B),
                R = "";
            e.level++;
            var z1 = "valid" + e.level;
            e.schema = b.validate, e.schemaPath = "";
            var K1 = B.compositeRule;
            B.compositeRule = e.compositeRule = !0;
            var y1 = B.validate(e).replace(/validate\.schema/g, y);
            B.compositeRule = e.compositeRule = K1, D += " " + y1
        } else {
            var J0 = J0 || [];
            if (J0.push(D), D = "", D += "  " + y + ".call( ", B.opts.passContext) D += "this";
            else D += "self";
            if (O || N.schema === !1) D += " , " + V + " ";
            else D += " , " + z + " , " + V + " , validate.schema" + B.schemaPath + " ";
            if (D += " , (dataPath || '')", B.errorPath != '""') D += " + " + B.errorPath;
            var F0 = F ? "data" + (F - 1 || "") : "parentData",
                d1 = F ? B.dataPathArr[F] : "parentDataProperty";
            D += " , " + F0 + " , " + d1 + " , rootData )  ";
            var H1 = D;
            if (D = J0.pop(), N.errors === !1) {
                if (D += " " + K + " = ", k) D += "await ";
                D += "" + H1 + "; "
            } else if (k) h = "customErrors" + G, D += " var " + h + " = null; try { " + K + " = await " + H1 + "; } catch (e) { " + K + " = false; if (e instanceof ValidationError) " + h + " = e.errors; else throw e; } ";
            else D += " " + h + " = null; " + K + " = " + H1 + "; "
        }
        if (N.modifying) D += " if (" + F0 + ") " + V + " = " + F0 + "[" + d1 + "];";
        if (D += "" + R, N.valid) {
            if (J) D += " if (true) { "
        } else {
            if (D += " if ( ", N.valid === void 0)
                if (D += " !", j) D += "" + z1;
                else D += "" + K;
            else D += " " + !N.valid + " ";
            D += ") { ", X = $.keyword;
            var J0 = J0 || [];
            J0.push(D), D = "";
            var J0 = J0 || [];
            if (J0.push(D), D = "", B.createErrors !== !1) {
                if (D += " { keyword: '" + (X || "custom") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { keyword: '" + $.keyword + "' } ", B.opts.messages !== !1) D += ` , message: 'should pass "` + $.keyword + `" keyword validation' `;
                if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
                D += " } "
            } else D += " {} ";
            var Z1 = D;
            if (D = J0.pop(), !B.compositeRule && J)
                if (B.async) D += " throw new ValidationError([" + Z1 + "]); ";
                else D += " validate.errors = [" + Z1 + "]; return false; ";
            else D += " var err = " + Z1 + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            var q1 = D;
            if (D = J0.pop(), P)
                if (N.errors) {
                    if (N.errors != "full") {
                        if (D += "  for (var " + a + "=" + C + "; " + a + "<errors; " + a + "++) { var " + n + " = vErrors[" + a + "]; if (" + n + ".dataPath === undefined) " + n + ".dataPath = (dataPath || '') + " + B.errorPath + "; if (" + n + ".schemaPath === undefined) { " + n + '.schemaPath = "' + W + '"; } ', B.opts.verbose) D += " " + n + ".schema = " + z + "; " + n + ".data = " + V + "; ";
                        D += " } "
                    }
                } else if (N.errors === !1) D += " " + q1 + " ";
            else {
                if (D += " if (" + C + " == errors) { " + q1 + " } else {  for (var " + a + "=" + C + "; " + a + "<errors; " + a + "++) { var " + n + " = vErrors[" + a + "]; if (" + n + ".dataPath === undefined) " + n + ".dataPath = (dataPath || '') + " + B.errorPath + "; if (" + n + ".schemaPath === undefined) { " + n + '.schemaPath = "' + W + '"; } ', B.opts.verbose) D += " " + n + ".schema = " + z + "; " + n + ".data = " + V + "; ";
                D += " } } "
            } else if (j) {
                if (D += "   var err =   ", B.createErrors !== !1) {
                    if (D += " { keyword: '" + (X || "custom") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { keyword: '" + $.keyword + "' } ", B.opts.messages !== !1) D += ` , message: 'should pass "` + $.keyword + `" keyword validation' `;
                    if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
                    D += " } "
                } else D += " {} ";
                if (D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !B.compositeRule && J)
                    if (B.async) D += " throw new ValidationError(vErrors); ";
                    else D += " validate.errors = vErrors; return false; "
            } else if (N.errors === !1) D += " " + q1 + " ";
            else {
                if (D += " if (Array.isArray(" + h + ")) { if (vErrors === null) vErrors = " + h + "; else vErrors = vErrors.concat(" + h + "); errors = vErrors.length;  for (var " + a + "=" + C + "; " + a + "<errors; " + a + "++) { var " + n + " = vErrors[" + a + "]; if (" + n + ".dataPath === undefined) " + n + ".dataPath = (dataPath || '') + " + B.errorPath + ";  " + n + '.schemaPath = "' + W + '";  ', B.opts.verbose) D += " " + n + ".schema = " + z + "; " + n + ".data = " + V + "; ";
                D += " } } else { " + q1 + " } "
            }
            if (D += " } ", J) D += " else { "
        }
        return D
    }
});