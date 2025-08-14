var uFB = E((TA3, gFB) => {
    var {
        defineProperty: Ok1,
        getOwnPropertyDescriptor: Bh6,
        getOwnPropertyNames: Qh6
    } = Object, Zh6 = Object.prototype.hasOwnProperty, fFB = (A, B) => Ok1(A, "name", {
        value: B,
        configurable: !0
    }), Dh6 = (A, B) => {
        for (var Q in B) Ok1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Gh6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Qh6(B))
                if (!Zh6.call(A, D) && D !== Q) Ok1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Bh6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Fh6 = (A) => Gh6(Ok1({}, "__esModule", {
        value: !0
    }), A), hFB = {};
    Dh6(hFB, {
        fromArrayBuffer: () => Yh6,
        fromString: () => Wh6
    });
    gFB.exports = Fh6(hFB);
    var Ih6 = qz0(),
        Nz0 = W1("buffer"),
        Yh6 = fFB((A, B = 0, Q = A.byteLength - B) => {
            if (!Ih6.isArrayBuffer(A)) throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return Nz0.Buffer.from(A, B, Q)
        }, "fromArrayBuffer"),
        Wh6 = fFB((A, B) => {
            if (typeof A !== "string") throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return B ? Nz0.Buffer.from(A, B) : Nz0.Buffer.from(A)
        }, "fromString")
});