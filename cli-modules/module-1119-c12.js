var c12 = E((zF4) => {
    var HF4 = m12();
    zF4.operation = function(A) {
        var B = zF4.timeouts(A);
        return new HF4(B, {
            forever: A && A.forever,
            unref: A && A.unref,
            maxRetryTime: A && A.maxRetryTime
        })
    };
    zF4.timeouts = function(A) {
        if (A instanceof Array) return [].concat(A);
        var B = {
            retries: 10,
            factor: 2,
            minTimeout: 1000,
            maxTimeout: 1 / 0,
            randomize: !1
        };
        for (var Q in A) B[Q] = A[Q];
        if (B.minTimeout > B.maxTimeout) throw new Error("minTimeout is greater than maxTimeout");
        var Z = [];
        for (var D = 0; D < B.retries; D++) Z.push(this.createTimeout(D, B));
        if (A && A.forever && !Z.length) Z.push(this.createTimeout(D, B));
        return Z.sort(function(G, F) {
            return G - F
        }), Z
    };
    zF4.createTimeout = function(A, B) {
        var Q = B.randomize ? Math.random() + 1 : 1,
            Z = Math.round(Q * B.minTimeout * Math.pow(B.factor, A));
        return Z = Math.min(Z, B.maxTimeout), Z
    };
    zF4.wrap = function(A, B, Q) {
        if (B instanceof Array) Q = B, B = null;
        if (!Q) {
            Q = [];
            for (var Z in A)
                if (typeof A[Z] === "function") Q.push(Z)
        }
        for (var D = 0; D < Q.length; D++) {
            var G = Q[D],
                F = A[G];
            A[G] = function I(Y) {
                var W = zF4.operation(B),
                    J = Array.prototype.slice.call(arguments, 1),
                    X = J.pop();
                J.push(function(V) {
                    if (W.retry(V)) return;
                    if (V) arguments[0] = W.mainError();
                    X.apply(this, arguments)
                }), W.attempt(function() {
                    Y.apply(A, J)
                })
            }.bind(A, F), A[G].options = B
        }
    }
});