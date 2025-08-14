var X7B = E((B13, J7B) => {
    var qk6 = xy1().MissingRef;
    J7B.exports = W7B;

    function W7B(A, B, Q) {
        var Z = this;
        if (typeof this._opts.loadSchema != "function") throw new Error("options.loadSchema should be a function");
        if (typeof B == "function") Q = B, B = void 0;
        var D = G(A).then(function() {
            var I = Z._addSchema(A, void 0, B);
            return I.validate || F(I)
        });
        if (Q) D.then(function(I) {
            Q(null, I)
        }, Q);
        return D;

        function G(I) {
            var Y = I.$schema;
            return Y && !Z.getSchema(Y) ? W7B.call(Z, {
                $ref: Y
            }, !0) : Promise.resolve()
        }

        function F(I) {
            try {
                return Z._compile(I)
            } catch (W) {
                if (W instanceof qk6) return Y(W);
                throw W
            }

            function Y(W) {
                var J = W.missingSchema;
                if (K(J)) throw new Error("Schema " + J + " is loaded but " + W.missingRef + " cannot be resolved");
                var X = Z._loadingSchemas[J];
                if (!X) X = Z._loadingSchemas[J] = Z._opts.loadSchema(J), X.then(V, V);
                return X.then(function(C) {
                    if (!K(J)) return G(C).then(function() {
                        if (!K(J)) Z.addSchema(C, J, void 0, B)
                    })
                }).then(function() {
                    return F(I)
                });

                function V() {
                    delete Z._loadingSchemas[J]
                }

                function K(C) {
                    return Z._refs[C] || Z._schemas[C]
                }
            }
        }
    }
});