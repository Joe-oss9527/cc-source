var t5B = E((Oe5, o5B) => {
    var vy1 = _y1(),
        fy1 = ym(),
        s5B = xy1(),
        ey6 = HH0(),
        a5B = zH0(),
        Ak6 = fy1.ucs2length,
        Bk6 = Oy1(),
        Qk6 = s5B.Validation;
    o5B.exports = EH0;

    function EH0(A, B, Q, Z) {
        var D = this,
            G = this._opts,
            F = [void 0],
            I = {},
            Y = [],
            W = {},
            J = [],
            X = {},
            V = [];
        B = B || {
            schema: A,
            refVal: F,
            refs: I
        };
        var K = Zk6.call(this, A, B, Z),
            C = this._compilations[K.index];
        if (K.compiling) return C.callValidate = N;
        var H = this._formats,
            z = this.RULES;
        try {
            var $ = R(A, B, Q, Z);
            C.validate = $;
            var L = C.callValidate;
            if (L) {
                if (L.schema = $.schema, L.errors = null, L.refs = $.refs, L.refVal = $.refVal, L.root = $.root, L.$async = $.$async, G.sourceCode) L.source = $.source
            }
            return $
        } finally {
            Dk6.call(this, A, B, Z)
        }

        function N() {
            var n = C.validate,
                k = n.apply(this, arguments);
            return N.errors = n.errors, k
        }

        function R(n, k, e, z1) {
            var K1 = !k || k && k.schema == n;
            if (k.schema != B.schema) return EH0.call(D, n, k, e, z1);
            var y1 = n.$async === !0,
                J0 = a5B({
                    isTop: !0,
                    schema: n,
                    isRoot: K1,
                    baseId: z1,
                    root: k,
                    schemaPath: "",
                    errSchemaPath: "#",
                    errorPath: '""',
                    MissingRefError: s5B.MissingRef,
                    RULES: z,
                    validate: a5B,
                    util: fy1,
                    resolve: vy1,
                    resolveRef: O,
                    usePattern: c,
                    useDefault: h,
                    useCustomRule: a,
                    opts: G,
                    formats: H,
                    logger: D.logger,
                    self: D
                });
            if (J0 = by1(F, Ik6) + by1(Y, Gk6) + by1(J, Fk6) + by1(V, Yk6) + J0, G.processCode) J0 = G.processCode(J0, n);
            var F0;
            try {
                var d1 = new Function("self", "RULES", "formats", "root", "refVal", "defaults", "customRules", "equal", "ucs2length", "ValidationError", J0);
                F0 = d1(D, z, H, B, F, J, V, Bk6, Ak6, Qk6), F[0] = F0
            } catch (H1) {
                throw D.logger.error("Error compiling schema, function code:", J0), H1
            }
            if (F0.schema = n, F0.errors = null, F0.refs = I, F0.refVal = F, F0.root = K1 ? F0 : k, y1) F0.$async = !0;
            if (G.sourceCode === !0) F0.source = {
                code: J0,
                patterns: Y,
                defaults: J
            };
            return F0
        }

        function O(n, k, e) {
            k = vy1.url(n, k);
            var z1 = I[k],
                K1, y1;
            if (z1 !== void 0) return K1 = F[z1], y1 = "refVal[" + z1 + "]", y(K1, y1);
            if (!e && B.refs) {
                var J0 = B.refs[k];
                if (J0 !== void 0) return K1 = B.refVal[J0], y1 = P(k, K1), y(K1, y1)
            }
            y1 = P(k);
            var F0 = vy1.call(D, R, B, k);
            if (F0 === void 0) {
                var d1 = Q && Q[k];
                if (d1) F0 = vy1.inlineRef(d1, G.inlineRefs) ? d1 : EH0.call(D, d1, B, Q, n)
            }
            if (F0 === void 0) j(k);
            else return b(k, F0), y(F0, y1)
        }

        function P(n, k) {
            var e = F.length;
            return F[e] = k, I[n] = e, "refVal" + e
        }

        function j(n) {
            delete I[n]
        }

        function b(n, k) {
            var e = I[n];
            F[e] = k
        }

        function y(n, k) {
            return typeof n == "object" || typeof n == "boolean" ? {
                code: k,
                schema: n,
                inline: !0
            } : {
                code: k,
                $async: n && !!n.$async
            }
        }

        function c(n) {
            var k = W[n];
            if (k === void 0) k = W[n] = Y.length, Y[k] = n;
            return "pattern" + k
        }

        function h(n) {
            switch (typeof n) {
                case "boolean":
                case "number":
                    return "" + n;
                case "string":
                    return fy1.toQuotedString(n);
                case "object":
                    if (n === null) return "null";
                    var k = ey6(n),
                        e = X[k];
                    if (e === void 0) e = X[k] = J.length, J[e] = n;
                    return "default" + e
            }
        }

        function a(n, k, e, z1) {
            if (D._opts.validateSchema !== !1) {
                var K1 = n.definition.dependencies;
                if (K1 && !K1.every(function(Q0) {
                        return Object.prototype.hasOwnProperty.call(e, Q0)
                    })) throw new Error("parent schema must have all required keywords: " + K1.join(","));
                var y1 = n.definition.validateSchema;
                if (y1) {
                    var J0 = y1(k);
                    if (!J0) {
                        var F0 = "keyword schema is invalid: " + D.errorsText(y1.errors);
                        if (D._opts.validateSchema == "log") D.logger.error(F0);
                        else throw new Error(F0)
                    }
                }
            }
            var d1 = n.definition.compile,
                H1 = n.definition.inline,
                Z1 = n.definition.macro,
                q1;
            if (d1) q1 = d1.call(D, k, e, z1);
            else if (Z1) {
                if (q1 = Z1.call(D, k, e, z1), G.validateSchema !== !1) D.validateSchema(q1, !0)
            } else if (H1) q1 = H1.call(D, z1, n.keyword, k, e);
            else if (q1 = n.definition.validate, !q1) return;
            if (q1 === void 0) throw new Error('custom keyword "' + n.keyword + '"failed to compile');
            var O1 = V.length;
            return V[O1] = q1, {
                code: "customRule" + O1,
                validate: q1
            }
        }
    }

    function Zk6(A, B, Q) {
        var Z = r5B.call(this, A, B, Q);
        if (Z >= 0) return {
            index: Z,
            compiling: !0
        };
        return Z = this._compilations.length, this._compilations[Z] = {
            schema: A,
            root: B,
            baseId: Q
        }, {
            index: Z,
            compiling: !1
        }
    }

    function Dk6(A, B, Q) {
        var Z = r5B.call(this, A, B, Q);
        if (Z >= 0) this._compilations.splice(Z, 1)
    }

    function r5B(A, B, Q) {
        for (var Z = 0; Z < this._compilations.length; Z++) {
            var D = this._compilations[Z];
            if (D.schema == A && D.root == B && D.baseId == Q) return Z
        }
        return -1
    }

    function Gk6(A, B) {
        return "var pattern" + A + " = new RegExp(" + fy1.toQuotedString(B[A]) + ");"
    }

    function Fk6(A) {
        return "var default" + A + " = defaults[" + A + "];"
    }

    function Ik6(A, B) {
        return B[A] === void 0 ? "" : "var refVal" + A + " = refVal[" + A + "];"
    }

    function Yk6(A) {
        return "var customRule" + A + " = customRules[" + A + "];"
    }

    function by1(A, B) {
        if (!A.length) return "";
        var Q = "";
        for (var Z = 0; Z < A.length; Z++) Q += B(Z, A);
        return Q
    }
});