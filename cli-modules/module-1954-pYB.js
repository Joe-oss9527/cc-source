var pYB = E((aA3, lYB) => {
    var {
        defineProperty: dk1,
        getOwnPropertyDescriptor: zu6,
        getOwnPropertyNames: Eu6
    } = Object, Uu6 = Object.prototype.hasOwnProperty, gz0 = (A, B) => dk1(A, "name", {
        value: B,
        configurable: !0
    }), wu6 = (A, B) => {
        for (var Q in B) dk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, $u6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Eu6(B))
                if (!Uu6.call(A, D) && D !== Q) dk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = zu6(B, D)) || Z.enumerable
                })
        }
        return A
    }, qu6 = (A) => $u6(dk1({}, "__esModule", {
        value: !0
    }), A), uYB = {};
    wu6(uYB, {
        EventStreamMarshaller: () => cYB,
        eventStreamSerdeProvider: () => Mu6
    });
    lYB.exports = qu6(uYB);
    var Nu6 = gYB(),
        Lu6 = W1("stream");
    async function* mYB(A) {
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
    gz0(mYB, "readabletoIterable");
    var dYB = class A {
        constructor({
            utf8Encoder: B,
            utf8Decoder: Q
        }) {
            this.universalMarshaller = new Nu6.EventStreamMarshaller({
                utf8Decoder: Q,
                utf8Encoder: B
            })
        }
        deserialize(B, Q) {
            let Z = typeof B[Symbol.asyncIterator] === "function" ? B : mYB(B);
            return this.universalMarshaller.deserialize(Z, Q)
        }
        serialize(B, Q) {
            return Lu6.Readable.from(this.universalMarshaller.serialize(B, Q))
        }
    };
    gz0(dYB, "EventStreamMarshaller");
    var cYB = dYB,
        Mu6 = gz0((A) => new cYB(A), "eventStreamSerdeProvider")
});