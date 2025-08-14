var _y1 = E((Ne5, c5B) => {
    var rZ1 = j5B(),
        u5B = Oy1(),
        yy1 = ym(),
        Py1 = WH0(),
        iy6 = g5B();
    c5B.exports = cx;
    cx.normalizeId = dx;
    cx.fullPath = Sy1;
    cx.url = jy1;
    cx.ids = oy6;
    cx.inlineRef = JH0;
    cx.schema = ky1;

    function cx(A, B, Q) {
        var Z = this._refs[Q];
        if (typeof Z == "string")
            if (this._refs[Z]) Z = this._refs[Z];
            else return cx.call(this, A, B, Z);
        if (Z = Z || this._schemas[Q], Z instanceof Py1) return JH0(Z.schema, this._opts.inlineRefs) ? Z.schema : Z.validate || this._compile(Z);
        var D = ky1.call(this, B, Q),
            G, F, I;
        if (D) G = D.schema, B = D.root, I = D.baseId;
        if (G instanceof Py1) F = G.validate || A.call(this, G.schema, B, void 0, I);
        else if (G !== void 0) F = JH0(G, this._opts.inlineRefs) ? G : A.call(this, G, B, void 0, I);
        return F
    }

    function ky1(A, B) {
        var Q = rZ1.parse(B),
            Z = d5B(Q),
            D = Sy1(this._getId(A.schema));
        if (Object.keys(A.schema).length === 0 || Z !== D) {
            var G = dx(Z),
                F = this._refs[G];
            if (typeof F == "string") return ny6.call(this, A, F, Q);
            else if (F instanceof Py1) {
                if (!F.validate) this._compile(F);
                A = F
            } else if (F = this._schemas[G], F instanceof Py1) {
                if (!F.validate) this._compile(F);
                if (G == dx(B)) return {
                    schema: F,
                    root: A,
                    baseId: D
                };
                A = F
            } else return;
            if (!A.schema) return;
            D = Sy1(this._getId(A.schema))
        }
        return m5B.call(this, Q, D, A.schema, A)
    }

    function ny6(A, B, Q) {
        var Z = ky1.call(this, A, B);
        if (Z) {
            var {
                schema: D,
                baseId: G
            } = Z;
            A = Z.root;
            var F = this._getId(D);
            if (F) G = jy1(G, F);
            return m5B.call(this, Q, G, D, A)
        }
    }
    var ay6 = yy1.toHash(["properties", "patternProperties", "enum", "dependencies", "definitions"]);

    function m5B(A, B, Q, Z) {
        if (A.fragment = A.fragment || "", A.fragment.slice(0, 1) != "/") return;
        var D = A.fragment.split("/");
        for (var G = 1; G < D.length; G++) {
            var F = D[G];
            if (F) {
                if (F = yy1.unescapeFragment(F), Q = Q[F], Q === void 0) break;
                var I;
                if (!ay6[F]) {
                    if (I = this._getId(Q), I) B = jy1(B, I);
                    if (Q.$ref) {
                        var Y = jy1(B, Q.$ref),
                            W = ky1.call(this, Z, Y);
                        if (W) Q = W.schema, Z = W.root, B = W.baseId
                    }
                }
            }
        }
        if (Q !== void 0 && Q !== Z.schema) return {
            schema: Q,
            root: Z,
            baseId: B
        }
    }
    var sy6 = yy1.toHash(["type", "format", "pattern", "maxLength", "minLength", "maxProperties", "minProperties", "maxItems", "minItems", "maximum", "minimum", "uniqueItems", "multipleOf", "required", "enum"]);

    function JH0(A, B) {
        if (B === !1) return !1;
        if (B === void 0 || B === !0) return XH0(A);
        else if (B) return VH0(A) <= B
    }

    function XH0(A) {
        var B;
        if (Array.isArray(A)) {
            for (var Q = 0; Q < A.length; Q++)
                if (B = A[Q], typeof B == "object" && !XH0(B)) return !1
        } else
            for (var Z in A) {
                if (Z == "$ref") return !1;
                if (B = A[Z], typeof B == "object" && !XH0(B)) return !1
            }
        return !0
    }

    function VH0(A) {
        var B = 0,
            Q;
        if (Array.isArray(A))
            for (var Z = 0; Z < A.length; Z++) {
                if (Q = A[Z], typeof Q == "object") B += VH0(Q);
                if (B == 1 / 0) return 1 / 0
            } else
                for (var D in A) {
                    if (D == "$ref") return 1 / 0;
                    if (sy6[D]) B++;
                    else {
                        if (Q = A[D], typeof Q == "object") B += VH0(Q) + 1;
                        if (B == 1 / 0) return 1 / 0
                    }
                }
        return B
    }

    function Sy1(A, B) {
        if (B !== !1) A = dx(A);
        var Q = rZ1.parse(A);
        return d5B(Q)
    }

    function d5B(A) {
        return rZ1.serialize(A).split("#")[0] + "#"
    }
    var ry6 = /#\/?$/;

    function dx(A) {
        return A ? A.replace(ry6, "") : ""
    }

    function jy1(A, B) {
        return B = dx(B), rZ1.resolve(A, B)
    }

    function oy6(A) {
        var B = dx(this._getId(A)),
            Q = {
                "": B
            },
            Z = {
                "": Sy1(B, !1)
            },
            D = {},
            G = this;
        return iy6(A, {
            allKeys: !0
        }, function(F, I, Y, W, J, X, V) {
            if (I === "") return;
            var K = G._getId(F),
                C = Q[W],
                H = Z[W] + "/" + J;
            if (V !== void 0) H += "/" + (typeof V == "number" ? V : yy1.escapeFragment(V));
            if (typeof K == "string") {
                K = C = dx(C ? rZ1.resolve(C, K) : K);
                var z = G._refs[K];
                if (typeof z == "string") z = G._refs[z];
                if (z && z.schema) {
                    if (!u5B(F, z.schema)) throw new Error('id "' + K + '" resolves to more than one schema')
                } else if (K != dx(H))
                    if (K[0] == "#") {
                        if (D[K] && !u5B(F, D[K])) throw new Error('id "' + K + '" resolves to more than one schema');
                        D[K] = F
                    } else G._refs[K] = H
            }
            Q[I] = C, Z[I] = H
        }), D
    }
});