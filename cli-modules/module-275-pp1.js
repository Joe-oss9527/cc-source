var pp1 = E((Gn8, Ta0) => {
    function kS9(A) {
        Q.debug = Q, Q.default = Q, Q.coerce = Y, Q.disable = F, Q.enable = D, Q.enabled = I, Q.humanize = Oa0(), Q.destroy = W, Object.keys(A).forEach((J) => {
            Q[J] = A[J]
        }), Q.names = [], Q.skips = [], Q.formatters = {};

        function B(J) {
            let X = 0;
            for (let V = 0; V < J.length; V++) X = (X << 5) - X + J.charCodeAt(V), X |= 0;
            return Q.colors[Math.abs(X) % Q.colors.length]
        }
        Q.selectColor = B;

        function Q(J) {
            let X, V = null,
                K, C;

            function H(...z) {
                if (!H.enabled) return;
                let $ = H,
                    L = Number(new Date),
                    N = L - (X || L);
                if ($.diff = N, $.prev = X, $.curr = L, X = L, z[0] = Q.coerce(z[0]), typeof z[0] !== "string") z.unshift("%O");
                let R = 0;
                z[0] = z[0].replace(/%([a-zA-Z%])/g, (P, j) => {
                    if (P === "%%") return "%";
                    R++;
                    let b = Q.formatters[j];
                    if (typeof b === "function") {
                        let y = z[R];
                        P = b.call($, y), z.splice(R, 1), R--
                    }
                    return P
                }), Q.formatArgs.call($, z), ($.log || Q.log).apply($, z)
            }
            if (H.namespace = J, H.useColors = Q.useColors(), H.color = Q.selectColor(J), H.extend = Z, H.destroy = Q.destroy, Object.defineProperty(H, "enabled", {
                    enumerable: !0,
                    configurable: !1,
                    get: () => {
                        if (V !== null) return V;
                        if (K !== Q.namespaces) K = Q.namespaces, C = Q.enabled(J);
                        return C
                    },
                    set: (z) => {
                        V = z
                    }
                }), typeof Q.init === "function") Q.init(H);
            return H
        }

        function Z(J, X) {
            let V = Q(this.namespace + (typeof X === "undefined" ? ":" : X) + J);
            return V.log = this.log, V
        }

        function D(J) {
            Q.save(J), Q.namespaces = J, Q.names = [], Q.skips = [];
            let X = (typeof J === "string" ? J : "").trim().replace(" ", ",").split(",").filter(Boolean);
            for (let V of X)
                if (V[0] === "-") Q.skips.push(V.slice(1));
                else Q.names.push(V)
        }

        function G(J, X) {
            let V = 0,
                K = 0,
                C = -1,
                H = 0;
            while (V < J.length)
                if (K < X.length && (X[K] === J[V] || X[K] === "*"))
                    if (X[K] === "*") C = K, H = V, K++;
                    else V++, K++;
            else if (C !== -1) K = C + 1, H++, V = H;
            else return !1;
            while (K < X.length && X[K] === "*") K++;
            return K === X.length
        }

        function F() {
            let J = [...Q.names, ...Q.skips.map((X) => "-" + X)].join(",");
            return Q.enable(""), J
        }

        function I(J) {
            for (let X of Q.skips)
                if (G(J, X)) return !1;
            for (let X of Q.names)
                if (G(J, X)) return !0;
            return !1
        }

        function Y(J) {
            if (J instanceof Error) return J.stack || J.message;
            return J
        }

        function W() {
            console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")
        }
        return Q.enable(Q.load()), Q
    }
    Ta0.exports = kS9
});