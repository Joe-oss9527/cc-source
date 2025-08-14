var Y8B = E((ga5, I8B) => {
    var kS6 = "Expected a function",
        G8B = NaN,
        _S6 = "[object Symbol]",
        xS6 = /^\s+|\s+$/g,
        vS6 = /^[-+]0x[0-9a-f]+$/i,
        bS6 = /^0b[01]+$/i,
        fS6 = /^0o[0-7]+$/i,
        hS6 = parseInt,
        gS6 = typeof global == "object" && global && global.Object === Object && global,
        uS6 = typeof self == "object" && self && self.Object === Object && self,
        mS6 = gS6 || uS6 || Function("return this")(),
        dS6 = Object.prototype,
        cS6 = dS6.toString,
        lS6 = Math.max,
        pS6 = Math.min,
        FC0 = function() {
            return mS6.Date.now()
        };

    function iS6(A, B, Q) {
        var Z, D, G, F, I, Y, W = 0,
            J = !1,
            X = !1,
            V = !0;
        if (typeof A != "function") throw new TypeError(kS6);
        if (B = F8B(B) || 0, IC0(Q)) J = !!Q.leading, X = "maxWait" in Q, G = X ? lS6(F8B(Q.maxWait) || 0, B) : G, V = "trailing" in Q ? !!Q.trailing : V;

        function K(P) {
            var j = Z,
                b = D;
            return Z = D = void 0, W = P, F = A.apply(b, j), F
        }

        function C(P) {
            return W = P, I = setTimeout($, B), J ? K(P) : F
        }

        function H(P) {
            var j = P - Y,
                b = P - W,
                y = B - j;
            return X ? pS6(y, G - b) : y
        }

        function z(P) {
            var j = P - Y,
                b = P - W;
            return Y === void 0 || j >= B || j < 0 || X && b >= G
        }

        function $() {
            var P = FC0();
            if (z(P)) return L(P);
            I = setTimeout($, H(P))
        }

        function L(P) {
            if (I = void 0, V && Z) return K(P);
            return Z = D = void 0, F
        }

        function N() {
            if (I !== void 0) clearTimeout(I);
            W = 0, Z = Y = D = I = void 0
        }

        function R() {
            return I === void 0 ? F : L(FC0())
        }

        function O() {
            var P = FC0(),
                j = z(P);
            if (Z = arguments, D = this, Y = P, j) {
                if (I === void 0) return C(Y);
                if (X) return I = setTimeout($, B), K(Y)
            }
            if (I === void 0) I = setTimeout($, B);
            return F
        }
        return O.cancel = N, O.flush = R, O
    }

    function IC0(A) {
        var B = typeof A;
        return !!A && (B == "object" || B == "function")
    }

    function nS6(A) {
        return !!A && typeof A == "object"
    }

    function aS6(A) {
        return typeof A == "symbol" || nS6(A) && cS6.call(A) == _S6
    }

    function F8B(A) {
        if (typeof A == "number") return A;
        if (aS6(A)) return G8B;
        if (IC0(A)) {
            var B = typeof A.valueOf == "function" ? A.valueOf() : A;
            A = IC0(B) ? B + "" : B
        }
        if (typeof A != "string") return A === 0 ? A : +A;
        A = A.replace(xS6, "");
        var Q = bS6.test(A);
        return Q || fS6.test(A) ? hS6(A.slice(2), Q ? 2 : 8) : vS6.test(A) ? G8B : +A
    }
    I8B.exports = iS6
});