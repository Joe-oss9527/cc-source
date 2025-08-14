var U7B = E((G13, E7B) => {
    var Lk6 = /^[a-z_$][a-z0-9_$-]*$/i,
        Mk6 = K7B(),
        Rk6 = z7B();
    E7B.exports = {
        add: Ok6,
        get: Tk6,
        remove: Pk6,
        validate: MH0
    };

    function Ok6(A, B) {
        var Q = this.RULES;
        if (Q.keywords[A]) throw new Error("Keyword " + A + " is already defined");
        if (!Lk6.test(A)) throw new Error("Keyword " + A + " is not a valid identifier");
        if (B) {
            this.validateKeyword(B, !0);
            var Z = B.type;
            if (Array.isArray(Z))
                for (var D = 0; D < Z.length; D++) F(A, Z[D], B);
            else F(A, Z, B);
            var G = B.metaSchema;
            if (G) {
                if (B.$data && this._opts.$data) G = {
                    anyOf: [G, {
                        $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
                    }]
                };
                B.validateSchema = this.compile(G, !0)
            }
        }
        Q.keywords[A] = Q.all[A] = !0;

        function F(I, Y, W) {
            var J;
            for (var X = 0; X < Q.length; X++) {
                var V = Q[X];
                if (V.type == Y) {
                    J = V;
                    break
                }
            }
            if (!J) J = {
                type: Y,
                rules: []
            }, Q.push(J);
            var K = {
                keyword: I,
                definition: W,
                custom: !0,
                code: Mk6,
                implements: W.implements
            };
            J.rules.push(K), Q.custom[I] = K
        }
        return this
    }

    function Tk6(A) {
        var B = this.RULES.custom[A];
        return B ? B.definition : this.RULES.keywords[A] || !1
    }

    function Pk6(A) {
        var B = this.RULES;
        delete B.keywords[A], delete B.all[A], delete B.custom[A];
        for (var Q = 0; Q < B.length; Q++) {
            var Z = B[Q].rules;
            for (var D = 0; D < Z.length; D++)
                if (Z[D].keyword == A) {
                    Z.splice(D, 1);
                    break
                }
        }
        return this
    }

    function MH0(A, B) {
        MH0.errors = null;
        var Q = this._validateKeyword = this._validateKeyword || this.compile(Rk6, !0);
        if (Q(A)) return !0;
        if (MH0.errors = Q.errors, B) throw new Error("custom keyword definition is invalid: " + this.errorsText(Q.errors));
        else return !1
    }
});