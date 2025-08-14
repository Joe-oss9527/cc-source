var e9B = E((t9B, Tx) => {
    (function() {
        var A, B, Q, Z, D, G, F, I, Y;
        ({
            assign: I,
            isFunction: Y
        } = $M()), Q = KK0(), Z = UK0(), D = a9B(), F = oS1(), G = o9B(), A = EG(), B = g71(), t9B.create = function(W, J, X, V) {
            var K, C;
            if (W == null) throw new Error("Root element needs a name.");
            if (V = I({}, J, X, V), K = new Z(V), C = K.element(W), !V.headless) {
                if (K.declaration(V), V.pubID != null || V.sysID != null) K.dtd(V)
            }
            return C
        }, t9B.begin = function(W, J, X) {
            if (Y(W))[J, X] = [W, J], W = {};
            if (J) return new D(W, J, X);
            else return new Z(W)
        }, t9B.stringWriter = function(W) {
            return new F(W)
        }, t9B.streamWriter = function(W, J) {
            return new G(W, J)
        }, t9B.implementation = new Q, t9B.nodeType = A, t9B.writerState = B
    }).call(t9B)
});