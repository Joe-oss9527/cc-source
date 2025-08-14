var U_0 = E((E_0) => {
    Object.defineProperty(E_0, "__esModule", {
        value: !0
    });
    var Zd1 = lH(),
        _19 = N21();

    function x19(A, B, Q = 250, Z, D, G, F) {
        if (!G.exception || !G.exception.values || !F || !Zd1.isInstanceOf(F.originalException, Error)) return;
        let I = G.exception.values.length > 0 ? G.exception.values[G.exception.values.length - 1] : void 0;
        if (I) G.exception.values = v19(Dd1(A, B, D, F.originalException, Z, G.exception.values, I, 0), Q)
    }

    function Dd1(A, B, Q, Z, D, G, F, I) {
        if (G.length >= Q + 1) return G;
        let Y = [...G];
        if (Zd1.isInstanceOf(Z[D], Error)) {
            H_0(F, I);
            let W = A(B, Z[D]),
                J = Y.length;
            z_0(W, D, J, I), Y = Dd1(A, B, Q, Z[D], D, [W, ...Y], W, J)
        }
        if (Array.isArray(Z.errors)) Z.errors.forEach((W, J) => {
            if (Zd1.isInstanceOf(W, Error)) {
                H_0(F, I);
                let X = A(B, W),
                    V = Y.length;
                z_0(X, `errors[${J}]`, V, I), Y = Dd1(A, B, Q, W, D, [X, ...Y], X, V)
            }
        });
        return Y
    }

    function H_0(A, B) {
        A.mechanism = A.mechanism || {
            type: "generic",
            handled: !0
        }, A.mechanism = {
            ...A.mechanism,
            ...A.type === "AggregateError" && {
                is_exception_group: !0
            },
            exception_id: B
        }
    }

    function z_0(A, B, Q, Z) {
        A.mechanism = A.mechanism || {
            type: "generic",
            handled: !0
        }, A.mechanism = {
            ...A.mechanism,
            type: "chained",
            source: B,
            exception_id: Q,
            parent_id: Z
        }
    }

    function v19(A, B) {
        return A.map((Q) => {
            if (Q.value) Q.value = _19.truncate(Q.value, B);
            return Q
        })
    }
    E_0.applyAggregateErrorsToEvent = x19
});