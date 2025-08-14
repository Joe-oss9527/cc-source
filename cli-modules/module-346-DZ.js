var DZ = E((Qt8, ne0) => {
    var {
        defineProperty: TK1,
        getOwnPropertyDescriptor: ob9,
        getOwnPropertyNames: tb9
    } = Object, eb9 = Object.prototype.hasOwnProperty, pe0 = (A, B) => TK1(A, "name", {
        value: B,
        configurable: !0
    }), Af9 = (A, B) => {
        for (var Q in B) TK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Bf9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of tb9(B))
                if (!eb9.call(A, D) && D !== Q) TK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ob9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Qf9 = (A) => Bf9(TK1({}, "__esModule", {
        value: !0
    }), A), ie0 = {};
    Af9(ie0, {
        fromArrayBuffer: () => Df9,
        fromString: () => Gf9
    });
    ne0.exports = Qf9(ie0);
    var Zf9 = le0(),
        Yn1 = W1("buffer"),
        Df9 = pe0((A, B = 0, Q = A.byteLength - B) => {
            if (!Zf9.isArrayBuffer(A)) throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return Yn1.Buffer.from(A, B, Q)
        }, "fromArrayBuffer"),
        Gf9 = pe0((A, B) => {
            if (typeof A !== "string") throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return B ? Yn1.Buffer.from(A, B) : Yn1.Buffer.from(A)
        }, "fromString")
});