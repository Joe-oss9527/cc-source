var O3B = E((ve5, R3B) => {
    R3B.exports = function A(B, Q, Z) {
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
        var H = "valid" + K.level,
            z = {},
            $ = {},
            L = B.opts.ownProperties;
        for (P in I) {
            if (P == "__proto__") continue;
            var N = I[P],
                R = Array.isArray(N) ? $ : z;
            R[P] = N
        }
        D += "var " + V + " = errors;";
        var O = B.errorPath;
        D += "var missing" + G + ";";
        for (var P in $)
            if (R = $[P], R.length) {
                if (D += " if ( " + X + B.util.getProperty(P) + " !== undefined ", L) D += " && Object.prototype.hasOwnProperty.call(" + X + ", '" + B.util.escapeQuotes(P) + "') ";
                if (J) {
                    D += " && ( ";
                    var j = R;
                    if (j) {
                        var b, y = -1,
                            c = j.length - 1;
                        while (y < c) {
                            if (b = j[y += 1], y) D += " || ";
                            var h = B.util.getProperty(b),
                                a = X + h;
                            if (D += " ( ( " + a + " === undefined ", L) D += " || ! Object.prototype.hasOwnProperty.call(" + X + ", '" + B.util.escapeQuotes(b) + "') ";
                            D += ") && (missing" + G + " = " + B.util.toQuotedString(B.opts.jsonPointers ? b : h) + ") ) "
                        }
                    }
                    D += ")) {  ";
                    var n = "missing" + G,
                        k = "' + " + n + " + '";
                    if (B.opts._errorDataPathProperty) B.errorPath = B.opts.jsonPointers ? B.util.getPathExpr(O, n, !0) : O + " + " + n;
                    var e = e || [];
                    if (e.push(D), D = "", B.createErrors !== !1) {
                        if (D += " { keyword: 'dependencies' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { property: '" + B.util.escapeQuotes(P) + "', missingProperty: '" + k + "', depsCount: " + R.length + ", deps: '" + B.util.escapeQuotes(R.length == 1 ? R[0] : R.join(", ")) + "' } ", B.opts.messages !== !1) {
                            if (D += " , message: 'should have ", R.length == 1) D += "property " + B.util.escapeQuotes(R[0]);
                            else D += "properties " + B.util.escapeQuotes(R.join(", "));
                            D += " when property " + B.util.escapeQuotes(P) + " is present' "
                        }
                        if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                        D += " } "
                    } else D += " {} ";
                    var z1 = D;
                    if (D = e.pop(), !B.compositeRule && J)
                        if (B.async) D += " throw new ValidationError([" + z1 + "]); ";
                        else D += " validate.errors = [" + z1 + "]; return false; ";
                    else D += " var err = " + z1 + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; "
                } else {
                    D += " ) { ";
                    var K1 = R;
                    if (K1) {
                        var b, y1 = -1,
                            J0 = K1.length - 1;
                        while (y1 < J0) {
                            b = K1[y1 += 1];
                            var h = B.util.getProperty(b),
                                k = B.util.escapeQuotes(b),
                                a = X + h;
                            if (B.opts._errorDataPathProperty) B.errorPath = B.util.getPath(O, b, B.opts.jsonPointers);
                            if (D += " if ( " + a + " === undefined ", L) D += " || ! Object.prototype.hasOwnProperty.call(" + X + ", '" + B.util.escapeQuotes(b) + "') ";
                            if (D += ") {  var err =   ", B.createErrors !== !1) {
                                if (D += " { keyword: 'dependencies' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { property: '" + B.util.escapeQuotes(P) + "', missingProperty: '" + k + "', depsCount: " + R.length + ", deps: '" + B.util.escapeQuotes(R.length == 1 ? R[0] : R.join(", ")) + "' } ", B.opts.messages !== !1) {
                                    if (D += " , message: 'should have ", R.length == 1) D += "property " + B.util.escapeQuotes(R[0]);
                                    else D += "properties " + B.util.escapeQuotes(R.join(", "));
                                    D += " when property " + B.util.escapeQuotes(P) + " is present' "
                                }
                                if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                                D += " } "
                            } else D += " {} ";
                            D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } "
                        }
                    }
                }
                if (D += " }   ", J) C += "}", D += " else { "
            } B.errorPath = O;
        var F0 = K.baseId;
        for (var P in z) {
            var N = z[P];
            if (B.opts.strictKeywords ? typeof N == "object" && Object.keys(N).length > 0 || N === !1 : B.util.schemaHasRules(N, B.RULES.all)) {
                if (D += " " + H + " = true; if ( " + X + B.util.getProperty(P) + " !== undefined ", L) D += " && Object.prototype.hasOwnProperty.call(" + X + ", '" + B.util.escapeQuotes(P) + "') ";
                if (D += ") { ", K.schema = N, K.schemaPath = Y + B.util.getProperty(P), K.errSchemaPath = W + "/" + B.util.escapeFragment(P), D += "  " + B.validate(K) + " ", K.baseId = F0, D += " }  ", J) D += " if (" + H + ") { ", C += "}"
            }
        }
        if (J) D += "   " + C + " if (" + V + " == errors) {";
        return D
    }
});