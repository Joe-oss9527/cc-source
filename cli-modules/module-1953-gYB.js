var gYB = E((nA3, hYB) => {
    var {
        defineProperty: mk1,
        getOwnPropertyDescriptor: Wu6,
        getOwnPropertyNames: Ju6
    } = Object, Xu6 = Object.prototype.hasOwnProperty, pe = (A, B) => mk1(A, "name", {
        value: B,
        configurable: !0
    }), Vu6 = (A, B) => {
        for (var Q in B) mk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ku6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ju6(B))
                if (!Xu6.call(A, D) && D !== Q) mk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Wu6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Cu6 = (A) => Ku6(mk1({}, "__esModule", {
        value: !0
    }), A), _YB = {};
    Vu6(_YB, {
        EventStreamMarshaller: () => fYB,
        eventStreamSerdeProvider: () => Hu6
    });
    hYB.exports = Cu6(_YB);
    var JD1 = kYB();

    function xYB(A) {
        let B = 0,
            Q = 0,
            Z = null,
            D = null,
            G = pe((I) => {
                if (typeof I !== "number") throw new Error("Attempted to allocate an event message where size was not a number: " + I);
                B = I, Q = 4, Z = new Uint8Array(I), new DataView(Z.buffer).setUint32(0, I, !1)
            }, "allocateMessage"),
            F = pe(async function*() {
                let I = A[Symbol.asyncIterator]();
                while (!0) {
                    let {
                        value: Y,
                        done: W
                    } = await I.next();
                    if (W) {
                        if (!B) return;
                        else if (B === Q) yield Z;
                        else throw new Error("Truncated event message received.");
                        return
                    }
                    let J = Y.length,
                        X = 0;
                    while (X < J) {
                        if (!Z) {
                            let K = J - X;
                            if (!D) D = new Uint8Array(4);
                            let C = Math.min(4 - Q, K);
                            if (D.set(Y.slice(X, X + C), Q), Q += C, X += C, Q < 4) break;
                            G(new DataView(D.buffer).getUint32(0, !1)), D = null
                        }
                        let V = Math.min(B - Q, J - X);
                        if (Z.set(Y.slice(X, X + V), Q), Q += V, X += V, B && B === Q) yield Z, Z = null, B = 0, Q = 0
                    }
                }
            }, "iterator");
        return {
            [Symbol.asyncIterator]: F
        }
    }
    pe(xYB, "getChunkedStream");

    function vYB(A, B) {
        return async function(Q) {
            let {
                value: Z
            } = Q.headers[":message-type"];
            if (Z === "error") {
                let D = new Error(Q.headers[":error-message"].value || "UnknownError");
                throw D.name = Q.headers[":error-code"].value, D
            } else if (Z === "exception") {
                let D = Q.headers[":exception-type"].value,
                    G = {
                        [D]: Q
                    },
                    F = await A(G);
                if (F.$unknown) {
                    let I = new Error(B(Q.body));
                    throw I.name = D, I
                }
                throw F[D]
            } else if (Z === "event") {
                let D = {
                        [Q.headers[":event-type"].value]: Q
                    },
                    G = await A(D);
                if (G.$unknown) return;
                return G
            } else throw Error(`Unrecognizable event type: ${Q.headers[":event-type"].value}`)
        }
    }
    pe(vYB, "getMessageUnmarshaller");
    var bYB = class A {
        constructor({
            utf8Encoder: B,
            utf8Decoder: Q
        }) {
            this.eventStreamCodec = new JD1.EventStreamCodec(B, Q), this.utfEncoder = B
        }
        deserialize(B, Q) {
            let Z = xYB(B);
            return new JD1.SmithyMessageDecoderStream({
                messageStream: new JD1.MessageDecoderStream({
                    inputStream: Z,
                    decoder: this.eventStreamCodec
                }),
                deserializer: vYB(Q, this.utfEncoder)
            })
        }
        serialize(B, Q) {
            return new JD1.MessageEncoderStream({
                messageStream: new JD1.SmithyMessageEncoderStream({
                    inputStream: B,
                    serializer: Q
                }),
                encoder: this.eventStreamCodec,
                includeEndFrame: !0
            })
        }
    };
    pe(bYB, "EventStreamMarshaller");
    var fYB = bYB,
        Hu6 = pe((A) => new fYB(A), "eventStreamSerdeProvider")
});