var FKB = E((n23, GKB) => {
    var {
        defineProperty: T_1,
        getOwnPropertyDescriptor: Zi6,
        getOwnPropertyNames: Di6
    } = Object, Gi6 = Object.prototype.hasOwnProperty, te = (A, B) => T_1(A, "name", {
        value: B,
        configurable: !0
    }), Fi6 = (A, B) => {
        for (var Q in B) T_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ii6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Di6(B))
                if (!Gi6.call(A, D) && D !== Q) T_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Zi6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Yi6 = (A) => Ii6(T_1({}, "__esModule", {
        value: !0
    }), A), BKB = {};
    Fi6(BKB, {
        EventStreamMarshaller: () => DKB,
        eventStreamSerdeProvider: () => Wi6
    });
    GKB.exports = Yi6(BKB);
    var UD1 = TE0();

    function QKB(A) {
        let B = 0,
            Q = 0,
            Z = null,
            D = null,
            G = te((I) => {
                if (typeof I !== "number") throw new Error("Attempted to allocate an event message where size was not a number: " + I);
                B = I, Q = 4, Z = new Uint8Array(I), new DataView(Z.buffer).setUint32(0, I, !1)
            }, "allocateMessage"),
            F = te(async function*() {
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
    te(QKB, "getChunkedStream");

    function ZKB(A, B) {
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
    te(ZKB, "getMessageUnmarshaller");
    var DKB = class {
            static {
                te(this, "EventStreamMarshaller")
            }
            constructor({
                utf8Encoder: A,
                utf8Decoder: B
            }) {
                this.eventStreamCodec = new UD1.EventStreamCodec(A, B), this.utfEncoder = A
            }
            deserialize(A, B) {
                let Q = QKB(A);
                return new UD1.SmithyMessageDecoderStream({
                    messageStream: new UD1.MessageDecoderStream({
                        inputStream: Q,
                        decoder: this.eventStreamCodec
                    }),
                    deserializer: ZKB(B, this.utfEncoder)
                })
            }
            serialize(A, B) {
                return new UD1.MessageEncoderStream({
                    messageStream: new UD1.SmithyMessageEncoderStream({
                        inputStream: A,
                        serializer: B
                    }),
                    encoder: this.eventStreamCodec,
                    includeEndFrame: !0
                })
            }
        },
        Wi6 = te((A) => new DKB(A), "eventStreamSerdeProvider")
});