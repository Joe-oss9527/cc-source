var OH0 = E((I13, P7B) => {
    var q7B = t5B(),
        km = _y1(),
        jk6 = A3B(),
        N7B = WH0(),
        yk6 = HH0(),
        kk6 = V3B(),
        _k6 = G7B(),
        L7B = Y7B(),
        M7B = ym();
    P7B.exports = wD;
    wD.prototype.validate = vk6;
    wD.prototype.compile = bk6;
    wD.prototype.addSchema = fk6;
    wD.prototype.addMetaSchema = hk6;
    wD.prototype.validateSchema = gk6;
    wD.prototype.getSchema = mk6;
    wD.prototype.removeSchema = ck6;
    wD.prototype.addFormat = ok6;
    wD.prototype.errorsText = rk6;
    wD.prototype._addSchema = lk6;
    wD.prototype._compile = pk6;
    wD.prototype.compileAsync = X7B();
    var dy1 = U7B();
    wD.prototype.addKeyword = dy1.add;
    wD.prototype.getKeyword = dy1.get;
    wD.prototype.removeKeyword = dy1.remove;
    wD.prototype.validateKeyword = dy1.validate;
    var R7B = xy1();
    wD.ValidationError = R7B.Validation;
    wD.MissingRefError = R7B.MissingRef;
    wD.$dataMetaSchema = L7B;
    var my1 = "http://json-schema.org/draft-07/schema",
        $7B = ["removeAdditional", "useDefaults", "coerceTypes", "strictDefaults"],
        xk6 = ["/properties"];

    function wD(A) {
        if (!(this instanceof wD)) return new wD(A);
        if (A = this._opts = M7B.copy(A) || {}, Z_6(this), this._schemas = {}, this._refs = {}, this._fragments = {}, this._formats = kk6(A.format), this._cache = A.cache || new jk6, this._loadingSchemas = {}, this._compilations = [], this.RULES = _k6(), this._getId = ik6(A), A.loopRequired = A.loopRequired || 1 / 0, A.errorDataPath == "property") A._errorDataPathProperty = !0;
        if (A.serialize === void 0) A.serialize = yk6;
        if (this._metaOpts = Q_6(this), A.formats) A_6(this);
        if (A.keywords) B_6(this);
        if (tk6(this), typeof A.meta == "object") this.addMetaSchema(A.meta);
        if (A.nullable) this.addKeyword("nullable", {
            metaSchema: {
                type: "boolean"
            }
        });
        ek6(this)
    }

    function vk6(A, B) {
        var Q;
        if (typeof A == "string") {
            if (Q = this.getSchema(A), !Q) throw new Error('no schema with key or ref "' + A + '"')
        } else {
            var Z = this._addSchema(A);
            Q = Z.validate || this._compile(Z)
        }
        var D = Q(B);
        if (Q.$async !== !0) this.errors = Q.errors;
        return D
    }

    function bk6(A, B) {
        var Q = this._addSchema(A, void 0, B);
        return Q.validate || this._compile(Q)
    }

    function fk6(A, B, Q, Z) {
        if (Array.isArray(A)) {
            for (var D = 0; D < A.length; D++) this.addSchema(A[D], void 0, Q, Z);
            return this
        }
        var G = this._getId(A);
        if (G !== void 0 && typeof G != "string") throw new Error("schema id must be string");
        return B = km.normalizeId(B || G), T7B(this, B), this._schemas[B] = this._addSchema(A, Q, Z, !0), this
    }

    function hk6(A, B, Q) {
        return this.addSchema(A, B, Q, !0), this
    }

    function gk6(A, B) {
        var Q = A.$schema;
        if (Q !== void 0 && typeof Q != "string") throw new Error("$schema must be a string");
        if (Q = Q || this._opts.defaultMeta || uk6(this), !Q) return this.logger.warn("meta-schema not available"), this.errors = null, !0;
        var Z = this.validate(Q, A);
        if (!Z && B) {
            var D = "schema is invalid: " + this.errorsText();
            if (this._opts.validateSchema == "log") this.logger.error(D);
            else throw new Error(D)
        }
        return Z
    }

    function uk6(A) {
        var B = A._opts.meta;
        return A._opts.defaultMeta = typeof B == "object" ? A._getId(B) || B : A.getSchema(my1) ? my1 : void 0, A._opts.defaultMeta
    }

    function mk6(A) {
        var B = O7B(this, A);
        switch (typeof B) {
            case "object":
                return B.validate || this._compile(B);
            case "string":
                return this.getSchema(B);
            case "undefined":
                return dk6(this, A)
        }
    }

    function dk6(A, B) {
        var Q = km.schema.call(A, {
            schema: {}
        }, B);
        if (Q) {
            var {
                schema: Z,
                root: D,
                baseId: G
            } = Q, F = q7B.call(A, Z, D, void 0, G);
            return A._fragments[B] = new N7B({
                ref: B,
                fragment: !0,
                schema: Z,
                root: D,
                baseId: G,
                validate: F
            }), F
        }
    }

    function O7B(A, B) {
        return B = km.normalizeId(B), A._schemas[B] || A._refs[B] || A._fragments[B]
    }

    function ck6(A) {
        if (A instanceof RegExp) return uy1(this, this._schemas, A), uy1(this, this._refs, A), this;
        switch (typeof A) {
            case "undefined":
                return uy1(this, this._schemas), uy1(this, this._refs), this._cache.clear(), this;
            case "string":
                var B = O7B(this, A);
                if (B) this._cache.del(B.cacheKey);
                return delete this._schemas[A], delete this._refs[A], this;
            case "object":
                var Q = this._opts.serialize,
                    Z = Q ? Q(A) : A;
                this._cache.del(Z);
                var D = this._getId(A);
                if (D) D = km.normalizeId(D), delete this._schemas[D], delete this._refs[D]
        }
        return this
    }

    function uy1(A, B, Q) {
        for (var Z in B) {
            var D = B[Z];
            if (!D.meta && (!Q || Q.test(Z))) A._cache.del(D.cacheKey), delete B[Z]
        }
    }

    function lk6(A, B, Q, Z) {
        if (typeof A != "object" && typeof A != "boolean") throw new Error("schema should be object or boolean");
        var D = this._opts.serialize,
            G = D ? D(A) : A,
            F = this._cache.get(G);
        if (F) return F;
        Z = Z || this._opts.addUsedSchema !== !1;
        var I = km.normalizeId(this._getId(A));
        if (I && Z) T7B(this, I);
        var Y = this._opts.validateSchema !== !1 && !B,
            W;
        if (Y && !(W = I && I == km.normalizeId(A.$schema))) this.validateSchema(A, !0);
        var J = km.ids.call(this, A),
            X = new N7B({
                id: I,
                schema: A,
                localRefs: J,
                cacheKey: G,
                meta: Q
            });
        if (I[0] != "#" && Z) this._refs[I] = X;
        if (this._cache.put(G, X), Y && W) this.validateSchema(A, !0);
        return X
    }

    function pk6(A, B) {
        if (A.compiling) {
            if (A.validate = D, D.schema = A.schema, D.errors = null, D.root = B ? B : D, A.schema.$async === !0) D.$async = !0;
            return D
        }
        A.compiling = !0;
        var Q;
        if (A.meta) Q = this._opts, this._opts = this._metaOpts;
        var Z;
        try {
            Z = q7B.call(this, A.schema, B, A.localRefs)
        } catch (G) {
            throw delete A.validate, G
        } finally {
            if (A.compiling = !1, A.meta) this._opts = Q
        }
        return A.validate = Z, A.refs = Z.refs, A.refVal = Z.refVal, A.root = Z.root, Z;

        function D() {
            var G = A.validate,
                F = G.apply(this, arguments);
            return D.errors = G.errors, F
        }
    }

    function ik6(A) {
        switch (A.schemaId) {
            case "auto":
                return sk6;
            case "id":
                return nk6;
            default:
                return ak6
        }
    }

    function nk6(A) {
        if (A.$id) this.logger.warn("schema $id ignored", A.$id);
        return A.id
    }

    function ak6(A) {
        if (A.id) this.logger.warn("schema id ignored", A.id);
        return A.$id
    }

    function sk6(A) {
        if (A.$id && A.id && A.$id != A.id) throw new Error("schema $id is different from id");
        return A.$id || A.id
    }

    function rk6(A, B) {
        if (A = A || this.errors, !A) return "No errors";
        B = B || {};
        var Q = B.separator === void 0 ? ", " : B.separator,
            Z = B.dataVar === void 0 ? "data" : B.dataVar,
            D = "";
        for (var G = 0; G < A.length; G++) {
            var F = A[G];
            if (F) D += Z + F.dataPath + " " + F.message + Q
        }
        return D.slice(0, -Q.length)
    }

    function ok6(A, B) {
        if (typeof B == "string") B = new RegExp(B);
        return this._formats[A] = B, this
    }

    function tk6(A) {
        var B;
        if (A._opts.$data) B = w7B(), A.addMetaSchema(B, B.$id, !0);
        if (A._opts.meta === !1) return;
        var Q = LH0();
        if (A._opts.$data) Q = L7B(Q, xk6);
        A.addMetaSchema(Q, my1, !0), A._refs["http://json-schema.org/schema"] = my1
    }

    function ek6(A) {
        var B = A._opts.schemas;
        if (!B) return;
        if (Array.isArray(B)) A.addSchema(B);
        else
            for (var Q in B) A.addSchema(B[Q], Q)
    }

    function A_6(A) {
        for (var B in A._opts.formats) {
            var Q = A._opts.formats[B];
            A.addFormat(B, Q)
        }
    }

    function B_6(A) {
        for (var B in A._opts.keywords) {
            var Q = A._opts.keywords[B];
            A.addKeyword(B, Q)
        }
    }

    function T7B(A, B) {
        if (A._schemas[B] || A._refs[B]) throw new Error('schema with key or id "' + B + '" already exists')
    }

    function Q_6(A) {
        var B = M7B.copy(A._opts);
        for (var Q = 0; Q < $7B.length; Q++) delete B[$7B[Q]];
        return B
    }

    function Z_6(A) {
        var B = A._opts.logger;
        if (B === !1) A.logger = {
            log: RH0,
            warn: RH0,
            error: RH0
        };
        else {
            if (B === void 0) B = console;
            if (!(typeof B == "object" && B.log && B.warn && B.error)) throw new Error("logger must implement log, warn and error methods");
            A.logger = B
        }
    }

    function RH0() {}
});