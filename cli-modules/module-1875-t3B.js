var t3B = E((re5, o3B) => {
    o3B.exports = function A(B, Q, Z) {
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
        var H = "schema" + G;
        if (!K)
            if (I.length < B.opts.loopRequired && B.schema.properties && Object.keys(B.schema.properties).length) {
                var z = [],
                    $ = I;
                if ($) {
                    var L, N = -1,
                        R = $.length - 1;
                    while (N < R) {
                        L = $[N += 1];
                        var O = B.schema.properties[L];
                        if (!(O && (B.opts.strictKeywords ? typeof O == "object" && Object.keys(O).length > 0 || O === !1 : B.util.schemaHasRules(O, B.RULES.all)))) z[z.length] = L
                    }
                }
            } else var z = I;
        if (K || z.length) {
            var P = B.errorPath,
                j = K || z.length >= B.opts.loopRequired,
                b = B.opts.ownProperties;
            if (J)
                if (D += " var missing" + G + "; ", j) {
                    if (!K) D += " var " + H + " = validate.schema" + Y + "; ";
                    var y = "i" + G,
                        c = "schema" + G + "[" + y + "]",
                        h = "' + " + c + " + '";
                    if (B.opts._errorDataPathProperty) B.errorPath = B.util.getPathExpr(P, c, B.opts.jsonPointers);
                    if (D += " var " + V + " = true; ", K) D += " if (schema" + G + " === undefined) " + V + " = true; else if (!Array.isArray(schema" + G + ")) " + V + " = false; else {";
                    if (D += " for (var " + y + " = 0; " + y + " < " + H + ".length; " + y + "++) { " + V + " = " + X + "[" + H + "[" + y + "]] !== undefined ", b) D += " &&   Object.prototype.hasOwnProperty.call(" + X + ", " + H + "[" + y + "]) ";
                    if (D += "; if (!" + V + ") break; } ", K) D += "  }  ";
                    D += "  if (!" + V + ") {   ";
                    var a = a || [];
                    if (a.push(D), D = "", B.createErrors !== !1) {
                        if (D += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { missingProperty: '" + h + "' } ", B.opts.messages !== !1) {
                            if (D += " , message: '", B.opts._errorDataPathProperty) D += "is a required property";
                            else D += "should have required property \\'" + h + "\\'";
                            D += "' "
                        }
                        if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                        D += " } "
                    } else D += " {} ";
                    var n = D;
                    if (D = a.pop(), !B.compositeRule && J)
                        if (B.async) D += " throw new ValidationError([" + n + "]); ";
                        else D += " validate.errors = [" + n + "]; return false; ";
                    else D += " var err = " + n + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                    D += " } else { "
                } else {
                    D += " if ( ";
                    var k = z;
                    if (k) {
                        var e, y = -1,
                            z1 = k.length - 1;
                        while (y < z1) {
                            if (e = k[y += 1], y) D += " || ";
                            var K1 = B.util.getProperty(e),
                                y1 = X + K1;
                            if (D += " ( ( " + y1 + " === undefined ", b) D += " || ! Object.prototype.hasOwnProperty.call(" + X + ", '" + B.util.escapeQuotes(e) + "') ";
                            D += ") && (missing" + G + " = " + B.util.toQuotedString(B.opts.jsonPointers ? e : K1) + ") ) "
                        }
                    }
                    D += ") {  ";
                    var c = "missing" + G,
                        h = "' + " + c + " + '";
                    if (B.opts._errorDataPathProperty) B.errorPath = B.opts.jsonPointers ? B.util.getPathExpr(P, c, !0) : P + " + " + c;
                    var a = a || [];
                    if (a.push(D), D = "", B.createErrors !== !1) {
                        if (D += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { missingProperty: '" + h + "' } ", B.opts.messages !== !1) {
                            if (D += " , message: '", B.opts._errorDataPathProperty) D += "is a required property";
                            else D += "should have required property \\'" + h + "\\'";
                            D += "' "
                        }
                        if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                        D += " } "
                    } else D += " {} ";
                    var n = D;
                    if (D = a.pop(), !B.compositeRule && J)
                        if (B.async) D += " throw new ValidationError([" + n + "]); ";
                        else D += " validate.errors = [" + n + "]; return false; ";
                    else D += " var err = " + n + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                    D += " } else { "
                }
            else if (j) {
                if (!K) D += " var " + H + " = validate.schema" + Y + "; ";
                var y = "i" + G,
                    c = "schema" + G + "[" + y + "]",
                    h = "' + " + c + " + '";
                if (B.opts._errorDataPathProperty) B.errorPath = B.util.getPathExpr(P, c, B.opts.jsonPointers);
                if (K) {
                    if (D += " if (" + H + " && !Array.isArray(" + H + ")) {  var err =   ", B.createErrors !== !1) {
                        if (D += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { missingProperty: '" + h + "' } ", B.opts.messages !== !1) {
                            if (D += " , message: '", B.opts._errorDataPathProperty) D += "is a required property";
                            else D += "should have required property \\'" + h + "\\'";
                            D += "' "
                        }
                        if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                        D += " } "
                    } else D += " {} ";
                    D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } else if (" + H + " !== undefined) { "
                }
                if (D += " for (var " + y + " = 0; " + y + " < " + H + ".length; " + y + "++) { if (" + X + "[" + H + "[" + y + "]] === undefined ", b) D += " || ! Object.prototype.hasOwnProperty.call(" + X + ", " + H + "[" + y + "]) ";
                if (D += ") {  var err =   ", B.createErrors !== !1) {
                    if (D += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { missingProperty: '" + h + "' } ", B.opts.messages !== !1) {
                        if (D += " , message: '", B.opts._errorDataPathProperty) D += "is a required property";
                        else D += "should have required property \\'" + h + "\\'";
                        D += "' "
                    }
                    if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                    D += " } "
                } else D += " {} ";
                if (D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } } ", K) D += "  }  "
            } else {
                var J0 = z;
                if (J0) {
                    var e, F0 = -1,
                        d1 = J0.length - 1;
                    while (F0 < d1) {
                        e = J0[F0 += 1];
                        var K1 = B.util.getProperty(e),
                            h = B.util.escapeQuotes(e),
                            y1 = X + K1;
                        if (B.opts._errorDataPathProperty) B.errorPath = B.util.getPath(P, e, B.opts.jsonPointers);
                        if (D += " if ( " + y1 + " === undefined ", b) D += " || ! Object.prototype.hasOwnProperty.call(" + X + ", '" + B.util.escapeQuotes(e) + "') ";
                        if (D += ") {  var err =   ", B.createErrors !== !1) {
                            if (D += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { missingProperty: '" + h + "' } ", B.opts.messages !== !1) {
                                if (D += " , message: '", B.opts._errorDataPathProperty) D += "is a required property";
                                else D += "should have required property \\'" + h + "\\'";
                                D += "' "
                            }
                            if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                            D += " } "
                        } else D += " {} ";
                        D += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } "
                    }
                }
            }
            B.errorPath = P
        } else if (J) D += " if (true) {";
        return D
    }
});