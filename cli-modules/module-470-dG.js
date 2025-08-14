var dG = E((g05, k3A) => {
    var {
        defineProperty: KH1,
        getOwnPropertyDescriptor: PAQ,
        getOwnPropertyNames: SAQ
    } = Object, jAQ = Object.prototype.hasOwnProperty, yAQ = (A, B) => KH1(A, "name", {
        value: B,
        configurable: !0
    }), kAQ = (A, B) => {
        for (var Q in B) KH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, _AQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of SAQ(B))
                if (!jAQ.call(A, D) && D !== Q) KH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = PAQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, xAQ = (A) => _AQ(KH1({}, "__esModule", {
        value: !0
    }), A), y3A = {};
    kAQ(y3A, {
        calculateBodyLength: () => vAQ
    });
    k3A.exports = xAQ(y3A);
    var j3A = W1("fs"),
        vAQ = yAQ((A) => {
            if (!A) return 0;
            if (typeof A === "string") return Buffer.byteLength(A);
            else if (typeof A.byteLength === "number") return A.byteLength;
            else if (typeof A.size === "number") return A.size;
            else if (typeof A.start === "number" && typeof A.end === "number") return A.end + 1 - A.start;
            else if (typeof A.path === "string" || Buffer.isBuffer(A.path)) return j3A.lstatSync(A.path).size;
            else if (typeof A.fd === "number") return j3A.fstatSync(A.fd).size;
            throw new Error(`Body Length computation failed for ${A}`)
        }, "calculateBodyLength")
});