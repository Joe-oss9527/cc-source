var zH0 = E((Re5, n5B) => {
    n5B.exports = function A(B, Q, Z) {
        var D = "",
            G = B.schema.$async === !0,
            F = B.util.schemaHasRulesExcept(B.schema, B.RULES.all, "$ref"),
            I = B.self._getId(B.schema);
        if (B.opts.strictKeywords) {
            var Y = B.util.schemaUnknownRules(B.schema, B.RULES.keywords);
            if (Y) {
                var W = "unknown keyword: " + Y;
                if (B.opts.strictKeywords === "log") B.logger.warn(W);
                else throw new Error(W)
            }
        }
        if (B.isTop) {
            if (D += " var validate = ", G) B.async = !0, D += "async ";
            if (D += "function(data, dataPath, parentData, parentDataProperty, rootData) { 'use strict'; ", I && (B.opts.sourceCode || B.opts.processCode)) D += " " + ("/*# sourceURL=" + I + " */") + " "
        }
        if (typeof B.schema == "boolean" || !(F || B.schema.$ref)) {
            var Q = "false schema",
                J = B.level,
                X = B.dataLevel,
                V = B.schema[Q],
                K = B.schemaPath + B.util.getProperty(Q),
                C = B.errSchemaPath + "/" + Q,
                O = !B.opts.allErrors,
                b, H = "data" + (X || ""),
                R = "valid" + J;
            if (B.schema === !1) {
                if (B.isTop) O = !0;
                else D += " var " + R + " = false; ";
                var z = z || [];
                if (z.push(D), D = "", B.createErrors !== !1) {
                    if (D += " { keyword: '" + (b || "false schema") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(C) + " , params: {} ", B.opts.messages !== !1) D += " , message: 'boolean schema is false' ";
                    if (B.opts.verbose) D += " , schema: false , parentSchema: validate.schema" + B.schemaPath + " , data: " + H + " ";
                    D += " } "
                } else D += " {} ";
                var $ = D;
                if (D = z.pop(), !B.compositeRule && O)
                    if (B.async) D += " throw new ValidationError([" + $ + "]); ";
                    else D += " validate.errors = [" + $ + "]; return false; ";
                else D += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; "
            } else if (B.isTop)
                if (G) D += " return data; ";
                else D += " validate.errors = null; return true; ";
            else D += " var " + R + " = true; ";
            if (B.isTop) D += " }; return validate; ";
            return D
        }
        if (B.isTop) {
            var L = B.isTop,
                J = B.level = 0,
                X = B.dataLevel = 0,
                H = "data";
            if (B.rootId = B.resolve.fullPath(B.self._getId(B.root.schema)), B.baseId = B.baseId || B.rootId, delete B.isTop, B.dataPathArr = [""], B.schema.default !== void 0 && B.opts.useDefaults && B.opts.strictDefaults) {
                var N = "default is ignored in the schema root";
                if (B.opts.strictDefaults === "log") B.logger.warn(N);
                else throw new Error(N)
            }
            D += " var vErrors = null; ", D += " var errors = 0;     ", D += " if (rootData === undefined) rootData = data; "
        } else {
            var {
                level: J,
                dataLevel: X
            } = B, H = "data" + (X || "");
            if (I) B.baseId = B.resolve.url(B.baseId, I);
            if (G && !B.async) throw new Error("async schema in sync schema");
            D += " var errs_" + J + " = errors;"
        }
        var R = "valid" + J,
            O = !B.opts.allErrors,
            P = "",
            j = "",
            b, y = B.schema.type,
            c = Array.isArray(y);
        if (y && B.opts.nullable && B.schema.nullable === !0) {
            if (c) {
                if (y.indexOf("null") == -1) y = y.concat("null")
            } else if (y != "null") y = [y, "null"], c = !0
        }
        if (c && y.length == 1) y = y[0], c = !1;
        if (B.schema.$ref && F) {
            if (B.opts.extendRefs == "fail") throw new Error('$ref: validation keywords used in schema at path "' + B.errSchemaPath + '" (see option extendRefs)');
            else if (B.opts.extendRefs !== !0) F = !1, B.logger.warn('$ref: keywords ignored in schema at path "' + B.errSchemaPath + '"')
        }
        if (B.schema.$comment && B.opts.$comment) D += " " + B.RULES.all.$comment.code(B, "$comment");
        if (y) {
            if (B.opts.coerceTypes) var h = B.util.coerceToTypes(B.opts.coerceTypes, y);
            var a = B.RULES.types[y];
            if (h || c || a === !0 || a && !K0(a)) {
                var K = B.schemaPath + ".type",
                    C = B.errSchemaPath + "/type",
                    K = B.schemaPath + ".type",
                    C = B.errSchemaPath + "/type",
                    n = c ? "checkDataTypes" : "checkDataType";
                if (D += " if (" + B.util[n](y, H, B.opts.strictNumbers, !0) + ") { ", h) {
                    var k = "dataType" + J,
                        e = "coerced" + J;
                    if (D += " var " + k + " = typeof " + H + "; var " + e + " = undefined; ", B.opts.coerceTypes == "array") D += " if (" + k + " == 'object' && Array.isArray(" + H + ") && " + H + ".length == 1) { " + H + " = " + H + "[0]; " + k + " = typeof " + H + "; if (" + B.util.checkDataType(B.schema.type, H, B.opts.strictNumbers) + ") " + e + " = " + H + "; } ";
                    D += " if (" + e + " !== undefined) ; ";
                    var z1 = h;
                    if (z1) {
                        var K1, y1 = -1,
                            J0 = z1.length - 1;
                        while (y1 < J0)
                            if (K1 = z1[y1 += 1], K1 == "string") D += " else if (" + k + " == 'number' || " + k + " == 'boolean') " + e + " = '' + " + H + "; else if (" + H + " === null) " + e + " = ''; ";
                            else if (K1 == "number" || K1 == "integer") {
                            if (D += " else if (" + k + " == 'boolean' || " + H + " === null || (" + k + " == 'string' && " + H + " && " + H + " == +" + H + " ", K1 == "integer") D += " && !(" + H + " % 1)";
                            D += ")) " + e + " = +" + H + "; "
                        } else if (K1 == "boolean") D += " else if (" + H + " === 'false' || " + H + " === 0 || " + H + " === null) " + e + " = false; else if (" + H + " === 'true' || " + H + " === 1) " + e + " = true; ";
                        else if (K1 == "null") D += " else if (" + H + " === '' || " + H + " === 0 || " + H + " === false) " + e + " = null; ";
                        else if (B.opts.coerceTypes == "array" && K1 == "array") D += " else if (" + k + " == 'string' || " + k + " == 'number' || " + k + " == 'boolean' || " + H + " == null) " + e + " = [" + H + "]; "
                    }
                    D += " else {   ";
                    var z = z || [];
                    if (z.push(D), D = "", B.createErrors !== !1) {
                        if (D += " { keyword: '" + (b || "type") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(C) + " , params: { type: '", c) D += "" + y.join(",");
                        else D += "" + y;
                        if (D += "' } ", B.opts.messages !== !1) {
                            if (D += " , message: 'should be ", c) D += "" + y.join(",");
                            else D += "" + y;
                            D += "' "
                        }
                        if (B.opts.verbose) D += " , schema: validate.schema" + K + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + H + " ";
                        D += " } "
                    } else D += " {} ";
                    var $ = D;
                    if (D = z.pop(), !B.compositeRule && O)
                        if (B.async) D += " throw new ValidationError([" + $ + "]); ";
                        else D += " validate.errors = [" + $ + "]; return false; ";
                    else D += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                    D += " } if (" + e + " !== undefined) {  ";
                    var F0 = X ? "data" + (X - 1 || "") : "parentData",
                        d1 = X ? B.dataPathArr[X] : "parentDataProperty";
                    if (D += " " + H + " = " + e + "; ", !X) D += "if (" + F0 + " !== undefined)";
                    D += " " + F0 + "[" + d1 + "] = " + e + "; } "
                } else {
                    var z = z || [];
                    if (z.push(D), D = "", B.createErrors !== !1) {
                        if (D += " { keyword: '" + (b || "type") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(C) + " , params: { type: '", c) D += "" + y.join(",");
                        else D += "" + y;
                        if (D += "' } ", B.opts.messages !== !1) {
                            if (D += " , message: 'should be ", c) D += "" + y.join(",");
                            else D += "" + y;
                            D += "' "
                        }
                        if (B.opts.verbose) D += " , schema: validate.schema" + K + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + H + " ";
                        D += " } "
                    } else D += " {} ";
                    var $ = D;
                    if (D = z.pop(), !B.compositeRule && O)
                        if (B.async) D += " throw new ValidationError([" + $ + "]); ";
                        else D += " validate.errors = [" + $ + "]; return false; ";
                    else D += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; "
                }
                D += " } "
            }
        }
        if (B.schema.$ref && !F) {
            if (D += " " + B.RULES.all.$ref.code(B, "$ref") + " ", O) {
                if (D += " } if (errors === ", L) D += "0";
                else D += "errs_" + J;
                D += ") { ", j += "}"
            }
        } else {
            var H1 = B.RULES;
            if (H1) {
                var a, Z1 = -1,
                    q1 = H1.length - 1;
                while (Z1 < q1)
                    if (a = H1[Z1 += 1], K0(a)) {
                        if (a.type) D += " if (" + B.util.checkDataType(a.type, H, B.opts.strictNumbers) + ") { ";
                        if (B.opts.useDefaults) {
                            if (a.type == "object" && B.schema.properties) {
                                var V = B.schema.properties,
                                    O1 = Object.keys(V),
                                    Q0 = O1;
                                if (Q0) {
                                    var I0, B0 = -1,
                                        t = Q0.length - 1;
                                    while (B0 < t) {
                                        I0 = Q0[B0 += 1];
                                        var B1 = V[I0];
                                        if (B1.default !== void 0) {
                                            var I1 = H + B.util.getProperty(I0);
                                            if (B.compositeRule) {
                                                if (B.opts.strictDefaults) {
                                                    var N = "default is ignored for: " + I1;
                                                    if (B.opts.strictDefaults === "log") B.logger.warn(N);
                                                    else throw new Error(N)
                                                }
                                            } else {
                                                if (D += " if (" + I1 + " === undefined ", B.opts.useDefaults == "empty") D += " || " + I1 + " === null || " + I1 + " === '' ";
                                                if (D += " ) " + I1 + " = ", B.opts.useDefaults == "shared") D += " " + B.useDefault(B1.default) + " ";
                                                else D += " " + JSON.stringify(B1.default) + " ";
                                                D += "; "
                                            }
                                        }
                                    }
                                }
                            } else if (a.type == "array" && Array.isArray(B.schema.items)) {
                                var E1 = B.schema.items;
                                if (E1) {
                                    var B1, y1 = -1,
                                        T1 = E1.length - 1;
                                    while (y1 < T1)
                                        if (B1 = E1[y1 += 1], B1.default !== void 0) {
                                            var I1 = H + "[" + y1 + "]";
                                            if (B.compositeRule) {
                                                if (B.opts.strictDefaults) {
                                                    var N = "default is ignored for: " + I1;
                                                    if (B.opts.strictDefaults === "log") B.logger.warn(N);
                                                    else throw new Error(N)
                                                }
                                            } else {
                                                if (D += " if (" + I1 + " === undefined ", B.opts.useDefaults == "empty") D += " || " + I1 + " === null || " + I1 + " === '' ";
                                                if (D += " ) " + I1 + " = ", B.opts.useDefaults == "shared") D += " " + B.useDefault(B1.default) + " ";
                                                else D += " " + JSON.stringify(B1.default) + " ";
                                                D += "; "
                                            }
                                        }
                                }
                            }
                        }
                        var Q1 = a.rules;
                        if (Q1) {
                            var v1, c1 = -1,
                                n1 = Q1.length - 1;
                            while (c1 < n1)
                                if (v1 = Q1[c1 += 1], M0(v1)) {
                                    var X0 = v1.code(B, v1.keyword, a.type);
                                    if (X0) {
                                        if (D += " " + X0 + " ", O) P += "}"
                                    }
                                }
                        }
                        if (O) D += " " + P + " ", P = "";
                        if (a.type) {
                            if (D += " } ", y && y === a.type && !h) {
                                D += " else { ";
                                var K = B.schemaPath + ".type",
                                    C = B.errSchemaPath + "/type",
                                    z = z || [];
                                if (z.push(D), D = "", B.createErrors !== !1) {
                                    if (D += " { keyword: '" + (b || "type") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(C) + " , params: { type: '", c) D += "" + y.join(",");
                                    else D += "" + y;
                                    if (D += "' } ", B.opts.messages !== !1) {
                                        if (D += " , message: 'should be ", c) D += "" + y.join(",");
                                        else D += "" + y;
                                        D += "' "
                                    }
                                    if (B.opts.verbose) D += " , schema: validate.schema" + K + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + H + " ";
                                    D += " } "
                                } else D += " {} ";
                                var $ = D;
                                if (D = z.pop(), !B.compositeRule && O)
                                    if (B.async) D += " throw new ValidationError([" + $ + "]); ";
                                    else D += " validate.errors = [" + $ + "]; return false; ";
                                else D += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                                D += " } "
                            }
                        }
                        if (O) {
                            if (D += " if (errors === ", L) D += "0";
                            else D += "errs_" + J;
                            D += ") { ", j += "}"
                        }
                    }
            }
        }
        if (O) D += " " + j + " ";
        if (L) {
            if (G) D += " if (errors === 0) return data;           ", D += " else throw new ValidationError(vErrors); ";
            else D += " validate.errors = vErrors; ", D += " return errors === 0;       ";
            D += " }; return validate;"
        } else D += " var " + R + " = errors === errs_" + J + ";";

        function K0(y0) {
            var LA = y0.rules;
            for (var S2 = 0; S2 < LA.length; S2++)
                if (M0(LA[S2])) return !0
        }

        function M0(y0) {
            return B.schema[y0.keyword] !== void 0 || y0.implements && UA(y0)
        }

        function UA(y0) {
            var LA = y0.implements;
            for (var S2 = 0; S2 < LA.length; S2++)
                if (B.schema[LA[S2]] !== void 0) return !0
        }
        return D
    }
});