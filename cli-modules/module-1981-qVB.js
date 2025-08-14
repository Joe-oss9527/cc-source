var qVB = E((R23, $VB) => {
    var {
        defineProperty: w_1,
        getOwnPropertyDescriptor: ul6,
        getOwnPropertyNames: ml6
    } = Object, dl6 = Object.prototype.hasOwnProperty, UVB = (A, B) => w_1(A, "name", {
        value: B,
        configurable: !0
    }), cl6 = (A, B) => {
        for (var Q in B) w_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ll6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ml6(B))
                if (!dl6.call(A, D) && D !== Q) w_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ul6(B, D)) || Z.enumerable
                })
        }
        return A
    }, pl6 = (A) => ll6(w_1({}, "__esModule", {
        value: !0
    }), A), wVB = {};
    cl6(wVB, {
        fromArrayBuffer: () => nl6,
        fromString: () => al6
    });
    $VB.exports = pl6(wVB);
    var il6 = EVB(),
        qE0 = W1("buffer"),
        nl6 = UVB((A, B = 0, Q = A.byteLength - B) => {
            if (!il6.isArrayBuffer(A)) throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return qE0.Buffer.from(A, B, Q)
        }, "fromArrayBuffer"),
        al6 = UVB((A, B) => {
            if (typeof A !== "string") throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return B ? qE0.Buffer.from(A, B) : qE0.Buffer.from(A)
        }, "fromString")
});