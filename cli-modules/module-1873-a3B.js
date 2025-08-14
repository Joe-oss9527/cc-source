var a3B = E((ae5, n3B) => {
    n3B.exports = function A(B, Q, Z) {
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
            z = "key" + G,
            $ = "idx" + G,
            L = K.dataLevel = B.dataLevel + 1,
            N = "data" + L,
            R = "dataProperties" + G,
            O = Object.keys(I || {}).filter(y1),
            P = B.schema.patternProperties || {},
            j = Object.keys(P).filter(y1),
            b = B.schema.additionalProperties,
            y = O.length || j.length,
            c = b === !1,
            h = typeof b == "object" && Object.keys(b).length,
            a = B.opts.removeAdditional,
            n = c || h || a,
            k = B.opts.ownProperties,
            e = B.baseId,
            z1 = B.schema.required;
        if (z1 && !(B.opts.$data && z1.$data) && z1.length < B.opts.loopRequired) var K1 = B.util.toHash(z1);

        function y1(M2) {
            return M2 !== "__proto__"
        }
        if (D += "var " + V + " = errors;var " + H + " = true;", k) D += " var " + R + " = undefined;";
        if (n) {
            if (k) D += " " + R + " = " + R + " || Object.keys(" + X + "); for (var " + $ + "=0; " + $ + "<" + R + ".length; " + $ + "++) { var " + z + " = " + R + "[" + $ + "]; ";
            else D += " for (var " + z + " in " + X + ") { ";
            if (y) {
                if (D += " var isAdditional" + G + " = !(false ", O.length)
                    if (O.length > 8) D += " || validate.schema" + Y + ".hasOwnProperty(" + z + ") ";
                    else {
                        var J0 = O;
                        if (J0) {
                            var F0, d1 = -1,
                                H1 = J0.length - 1;
                            while (d1 < H1) F0 = J0[d1 += 1], D += " || " + z + " == " + B.util.toQuotedString(F0) + " "
                        }
                    } if (j.length) {
                    var Z1 = j;
                    if (Z1) {
                        var q1, O1 = -1,
                            Q0 = Z1.length - 1;
                        while (O1 < Q0) q1 = Z1[O1 += 1], D += " || " + B.usePattern(q1) + ".test(" + z + ") "
                    }
                }
                D += " ); if (isAdditional" + G + ") { "
            }
            if (a == "all") D += " delete " + X + "[" + z + "]; ";
            else {
                var I0 = B.errorPath,
                    B0 = "' + " + z + " + '";
                if (B.opts._errorDataPathProperty) B.errorPath = B.util.getPathExpr(B.errorPath, z, B.opts.jsonPointers);
                if (c)
                    if (a) D += " delete " + X + "[" + z + "]; ";
                    else {
                        D += " " + H + " = false; ";
                        var t = W;
                        W = B.errSchemaPath + "/additionalProperties";
                        var B1 = B1 || [];
                        if (B1.push(D), D = "", B.createErrors !== !1) {
                            if (D += " { keyword: 'additionalProperties' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { additionalProperty: '" + B0 + "' } ", B.opts.messages !== !1) {
                                if (D += " , message: '", B.opts._errorDataPathProperty) D += "is an invalid additional property";
                                else D += "should NOT have additional properties";
                                D += "' "
                            }
                            if (B.opts.verbose) D += " , schema: false , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                            D += " } "
                        } else D += " {} ";
                        var I1 = D;
                        if (D = B1.pop(), !B.compositeRule && J)
                            if (B.async) D += " throw new ValidationError([" + I1 + "]); ";
                            else D += " validate.errors = [" + I1 + "]; return false; ";
                        else D += " var err = " + I1 + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                        if (W = t, J) D += " break; "
                    }
                else if (h)
                    if (a == "failing") {
                        D += " var " + V + " = errors;  ";
                        var E1 = B.compositeRule;
                        B.compositeRule = K.compositeRule = !0, K.schema = b, K.schemaPath = B.schemaPath + ".additionalProperties", K.errSchemaPath = B.errSchemaPath + "/additionalProperties", K.errorPath = B.opts._errorDataPathProperty ? B.errorPath : B.util.getPathExpr(B.errorPath, z, B.opts.jsonPointers);
                        var T1 = X + "[" + z + "]";
                        K.dataPathArr[L] = z;
                        var Q1 = B.validate(K);
                        if (K.baseId = e, B.util.varOccurences(Q1, N) < 2) D += " " + B.util.varReplace(Q1, N, T1) + " ";
                        else D += " var " + N + " = " + T1 + "; " + Q1 + " ";
                        D += " if (!" + H + ") { errors = " + V + "; if (validate.errors !== null) { if (errors) validate.errors.length = errors; else validate.errors = null; } delete " + X + "[" + z + "]; }  ", B.compositeRule = K.compositeRule = E1
                    } else {
                        K.schema = b, K.schemaPath = B.schemaPath + ".additionalProperties", K.errSchemaPath = B.errSchemaPath + "/additionalProperties", K.errorPath = B.opts._errorDataPathProperty ? B.errorPath : B.util.getPathExpr(B.errorPath, z, B.opts.jsonPointers);
                        var T1 = X + "[" + z + "]";
                        K.dataPathArr[L] = z;
                        var Q1 = B.validate(K);
                        if (K.baseId = e, B.util.varOccurences(Q1, N) < 2) D += " " + B.util.varReplace(Q1, N, T1) + " ";
                        else D += " var " + N + " = " + T1 + "; " + Q1 + " ";
                        if (J) D += " if (!" + H + ") break; "
                    } B.errorPath = I0
            }
            if (y) D += " } ";
            if (D += " }  ", J) D += " if (" + H + ") { ", C += "}"
        }
        var v1 = B.opts.useDefaults && !B.compositeRule;
        if (O.length) {
            var c1 = O;
            if (c1) {
                var F0, n1 = -1,
                    X0 = c1.length - 1;
                while (n1 < X0) {
                    F0 = c1[n1 += 1];
                    var K0 = I[F0];
                    if (B.opts.strictKeywords ? typeof K0 == "object" && Object.keys(K0).length > 0 || K0 === !1 : B.util.schemaHasRules(K0, B.RULES.all)) {
                        var M0 = B.util.getProperty(F0),
                            T1 = X + M0,
                            UA = v1 && K0.default !== void 0;
                        K.schema = K0, K.schemaPath = Y + M0, K.errSchemaPath = W + "/" + B.util.escapeFragment(F0), K.errorPath = B.util.getPath(B.errorPath, F0, B.opts.jsonPointers), K.dataPathArr[L] = B.util.toQuotedString(F0);
                        var Q1 = B.validate(K);
                        if (K.baseId = e, B.util.varOccurences(Q1, N) < 2) {
                            Q1 = B.util.varReplace(Q1, N, T1);
                            var y0 = T1
                        } else {
                            var y0 = N;
                            D += " var " + N + " = " + T1 + "; "
                        }
                        if (UA) D += " " + Q1 + " ";
                        else {
                            if (K1 && K1[F0]) {
                                if (D += " if ( " + y0 + " === undefined ", k) D += " || ! Object.prototype.hasOwnProperty.call(" + X + ", '" + B.util.escapeQuotes(F0) + "') ";
                                D += ") { " + H + " = false; ";
                                var I0 = B.errorPath,
                                    t = W,
                                    LA = B.util.escapeQuotes(F0);
                                if (B.opts._errorDataPathProperty) B.errorPath = B.util.getPath(I0, F0, B.opts.jsonPointers);
                                W = B.errSchemaPath + "/required";
                                var B1 = B1 || [];
                                if (B1.push(D), D = "", B.createErrors !== !1) {
                                    if (D += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { missingProperty: '" + LA + "' } ", B.opts.messages !== !1) {
                                        if (D += " , message: '", B.opts._errorDataPathProperty) D += "is a required property";
                                        else D += "should have required property \\'" + LA + "\\'";
                                        D += "' "
                                    }
                                    if (B.opts.verbose) D += " , schema: validate.schema" + Y + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " ";
                                    D += " } "
                                } else D += " {} ";
                                var I1 = D;
                                if (D = B1.pop(), !B.compositeRule && J)
                                    if (B.async) D += " throw new ValidationError([" + I1 + "]); ";
                                    else D += " validate.errors = [" + I1 + "]; return false; ";
                                else D += " var err = " + I1 + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                                W = t, B.errorPath = I0, D += " } else { "
                            } else if (J) {
                                if (D += " if ( " + y0 + " === undefined ", k) D += " || ! Object.prototype.hasOwnProperty.call(" + X + ", '" + B.util.escapeQuotes(F0) + "') ";
                                D += ") { " + H + " = true; } else { "
                            } else {
                                if (D += " if (" + y0 + " !== undefined ", k) D += " &&   Object.prototype.hasOwnProperty.call(" + X + ", '" + B.util.escapeQuotes(F0) + "') ";
                                D += " ) { "
                            }
                            D += " " + Q1 + " } "
                        }
                    }
                    if (J) D += " if (" + H + ") { ", C += "}"
                }
            }
        }
        if (j.length) {
            var S2 = j;
            if (S2) {
                var q1, $2 = -1,
                    QB = S2.length - 1;
                while ($2 < QB) {
                    q1 = S2[$2 += 1];
                    var K0 = P[q1];
                    if (B.opts.strictKeywords ? typeof K0 == "object" && Object.keys(K0).length > 0 || K0 === !1 : B.util.schemaHasRules(K0, B.RULES.all)) {
                        if (K.schema = K0, K.schemaPath = B.schemaPath + ".patternProperties" + B.util.getProperty(q1), K.errSchemaPath = B.errSchemaPath + "/patternProperties/" + B.util.escapeFragment(q1), k) D += " " + R + " = " + R + " || Object.keys(" + X + "); for (var " + $ + "=0; " + $ + "<" + R + ".length; " + $ + "++) { var " + z + " = " + R + "[" + $ + "]; ";
                        else D += " for (var " + z + " in " + X + ") { ";
                        D += " if (" + B.usePattern(q1) + ".test(" + z + ")) { ", K.errorPath = B.util.getPathExpr(B.errorPath, z, B.opts.jsonPointers);
                        var T1 = X + "[" + z + "]";
                        K.dataPathArr[L] = z;
                        var Q1 = B.validate(K);
                        if (K.baseId = e, B.util.varOccurences(Q1, N) < 2) D += " " + B.util.varReplace(Q1, N, T1) + " ";
                        else D += " var " + N + " = " + T1 + "; " + Q1 + " ";
                        if (J) D += " if (!" + H + ") break; ";
                        if (D += " } ", J) D += " else " + H + " = true; ";
                        if (D += " }  ", J) D += " if (" + H + ") { ", C += "}"
                    }
                }
            }
        }
        if (J) D += " " + C + " if (" + V + " == errors) {";
        return D
    }
});