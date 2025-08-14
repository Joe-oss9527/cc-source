var qI = E((_m5, xr2) => {
    var CG = xr2.exports = QM(),
        _r2 = MW0(),
        nJ0, aJ0;
    CG.codegen = ts2();
    CG.fetch = Ar2();
    CG.path = Zr2();
    CG.fs = CG.inquire("fs");
    CG.toArray = function A(B) {
        if (B) {
            var Q = Object.keys(B),
                Z = new Array(Q.length),
                D = 0;
            while (D < Q.length) Z[D] = B[Q[D++]];
            return Z
        }
        return []
    };
    CG.toObject = function A(B) {
        var Q = {},
            Z = 0;
        while (Z < B.length) {
            var D = B[Z++],
                G = B[Z++];
            if (G !== void 0) Q[D] = G
        }
        return Q
    };
    var xC6 = /\\/g,
        vC6 = /"/g;
    CG.isReserved = function A(B) {
        return /^(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$/.test(B)
    };
    CG.safeProp = function A(B) {
        if (!/^[$\w_]+$/.test(B) || CG.isReserved(B)) return '["' + B.replace(xC6, "\\\\").replace(vC6, "\\\"") + '"]';
        return "." + B
    };
    CG.ucFirst = function A(B) {
        return B.charAt(0).toUpperCase() + B.substring(1)
    };
    var bC6 = /_([a-z])/g;
    CG.camelCase = function A(B) {
        return B.substring(0, 1) + B.substring(1).replace(bC6, function(Q, Z) {
            return Z.toUpperCase()
        })
    };
    CG.compareFieldsById = function A(B, Q) {
        return B.id - Q.id
    };
    CG.decorateType = function A(B, Q) {
        if (B.$type) {
            if (Q && B.$type.name !== Q) CG.decorateRoot.remove(B.$type), B.$type.name = Q, CG.decorateRoot.add(B.$type);
            return B.$type
        }
        if (!nJ0) nJ0 = PP1();
        var Z = new nJ0(Q || B.name);
        return CG.decorateRoot.add(Z), Z.ctor = B, Object.defineProperty(B, "$type", {
            value: Z,
            enumerable: !1
        }), Object.defineProperty(B.prototype, "$type", {
            value: Z,
            enumerable: !1
        }), Z
    };
    var fC6 = 0;
    CG.decorateEnum = function A(B) {
        if (B.$type) return B.$type;
        if (!aJ0) aJ0 = F$();
        var Q = new aJ0("Enum" + fC6++, B);
        return CG.decorateRoot.add(Q), Object.defineProperty(B, "$type", {
            value: Q,
            enumerable: !1
        }), Q
    };
    CG.setProperty = function A(B, Q, Z) {
        function D(G, F, I) {
            var Y = F.shift();
            if (Y === "__proto__" || Y === "prototype") return G;
            if (F.length > 0) G[Y] = D(G[Y] || {}, F, I);
            else {
                var W = G[Y];
                if (W) I = [].concat(W).concat(I);
                G[Y] = I
            }
            return G
        }
        if (typeof B !== "object") throw TypeError("dst must be an object");
        if (!Q) throw TypeError("path must be specified");
        return Q = Q.split("."), D(B, Q, Z)
    };
    Object.defineProperty(CG, "decorateRoot", {
        get: function() {
            return _r2.decorated || (_r2.decorated = new(yP1()))
        }
    })
});