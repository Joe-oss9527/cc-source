var XKB = E((s23, JKB) => {
    var {
        defineProperty: P_1,
        getOwnPropertyDescriptor: Ji6,
        getOwnPropertyNames: Xi6
    } = Object, Vi6 = Object.prototype.hasOwnProperty, PE0 = (A, B) => P_1(A, "name", {
        value: B,
        configurable: !0
    }), Ki6 = (A, B) => {
        for (var Q in B) P_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ci6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Xi6(B))
                if (!Vi6.call(A, D) && D !== Q) P_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ji6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Hi6 = (A) => Ci6(P_1({}, "__esModule", {
        value: !0
    }), A), IKB = {};
    Ki6(IKB, {
        EventStreamMarshaller: () => WKB,
        eventStreamSerdeProvider: () => Ui6
    });
    JKB.exports = Hi6(IKB);
    var zi6 = FKB(),
        Ei6 = W1("stream");
    async function* YKB(A) {
        let B = !1,
            Q = !1,
            Z = new Array;
        A.on("error", (D) => {
            if (!B) B = !0;
            if (D) throw D
        }), A.on("data", (D) => {
            Z.push(D)
        }), A.on("end", () => {
            B = !0
        });
        while (!Q) {
            let D = await new Promise((G) => setTimeout(() => G(Z.shift()), 0));
            if (D) yield D;
            Q = B && Z.length === 0
        }
    }
    PE0(YKB, "readabletoIterable");
    var WKB = class {
            static {
                PE0(this, "EventStreamMarshaller")
            }
            constructor({
                utf8Encoder: A,
                utf8Decoder: B
            }) {
                this.universalMarshaller = new zi6.EventStreamMarshaller({
                    utf8Decoder: B,
                    utf8Encoder: A
                })
            }
            deserialize(A, B) {
                let Q = typeof A[Symbol.asyncIterator] === "function" ? A : YKB(A);
                return this.universalMarshaller.deserialize(Q, B)
            }
            serialize(A, B) {
                return Ei6.Readable.from(this.universalMarshaller.serialize(A, B))
            }
        },
        Ui6 = PE0((A) => new WKB(A), "eventStreamSerdeProvider")
});