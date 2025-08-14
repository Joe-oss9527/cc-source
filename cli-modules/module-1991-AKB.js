var AKB = E((l23, eVB) => {
    var {
        defineProperty: R_1,
        getOwnPropertyDescriptor: np6,
        getOwnPropertyNames: ap6
    } = Object, sp6 = Object.prototype.hasOwnProperty, O_1 = (A, B) => R_1(A, "name", {
        value: B,
        configurable: !0
    }), rp6 = (A, B) => {
        for (var Q in B) R_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, op6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ap6(B))
                if (!sp6.call(A, D) && D !== Q) R_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = np6(B, D)) || Z.enumerable
                })
        }
        return A
    }, tp6 = (A) => op6(R_1({}, "__esModule", {
        value: !0
    }), A), oVB = {};
    rp6(oVB, {
        eventStreamPayloadHandlerProvider: () => Qi6
    });
    eVB.exports = tp6(oVB);
    var ep6 = TE0(),
        M_1 = W1("stream"),
        Ai6 = class extends M_1.Transform {
            static {
                O_1(this, "EventSigningStream")
            }
            priorSignature;
            messageSigner;
            eventStreamCodec;
            systemClockOffsetProvider;
            constructor(A) {
                super({
                    autoDestroy: !0,
                    readableObjectMode: !0,
                    writableObjectMode: !0,
                    ...A
                });
                this.priorSignature = A.priorSignature, this.eventStreamCodec = A.eventStreamCodec, this.messageSigner = A.messageSigner, this.systemClockOffsetProvider = A.systemClockOffsetProvider
            }
            async _transform(A, B, Q) {
                try {
                    let Z = new Date(Date.now() + await this.systemClockOffsetProvider()),
                        D = {
                            ":date": {
                                type: "timestamp",
                                value: Z
                            }
                        },
                        G = await this.messageSigner.sign({
                            message: {
                                body: A,
                                headers: D
                            },
                            priorSignature: this.priorSignature
                        }, {
                            signingDate: Z
                        });
                    this.priorSignature = G.signature;
                    let F = this.eventStreamCodec.encode({
                        headers: {
                            ...D,
                            ":chunk-signature": {
                                type: "binary",
                                value: tVB(G.signature)
                            }
                        },
                        body: A
                    });
                    return this.push(F), Q()
                } catch (Z) {
                    Q(Z)
                }
            }
        };

    function tVB(A) {
        let B = Buffer.from(A, "hex");
        return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT)
    }
    O_1(tVB, "getSignatureBinary");
    var Bi6 = class {
            static {
                O_1(this, "EventStreamPayloadHandler")
            }
            messageSigner;
            eventStreamCodec;
            systemClockOffsetProvider;
            constructor(A) {
                this.messageSigner = A.messageSigner, this.eventStreamCodec = new ep6.EventStreamCodec(A.utf8Encoder, A.utf8Decoder), this.systemClockOffsetProvider = async () => A.systemClockOffset ?? 0
            }
            async handle(A, B, Q = {}) {
                let Z = B.request,
                    {
                        body: D,
                        query: G
                    } = Z;
                if (!(D instanceof M_1.Readable)) throw new Error("Eventstream payload must be a Readable stream.");
                let F = D;
                Z.body = new M_1.PassThrough({
                    objectMode: !0
                });
                let Y = Z.headers?.authorization?.match(/Signature=([\w]+)$/)?.[1] ?? G?.["X-Amz-Signature"] ?? "",
                    W = new Ai6({
                        priorSignature: Y,
                        eventStreamCodec: this.eventStreamCodec,
                        messageSigner: await this.messageSigner(),
                        systemClockOffsetProvider: this.systemClockOffsetProvider
                    });
                M_1.pipeline(F, W, Z.body, (X) => {
                    if (X) throw X
                });
                let J;
                try {
                    J = await A(B)
                } catch (X) {
                    throw Z.body.end(), X
                }
                return J
            }
        },
        Qi6 = O_1((A) => new Bi6(A), "eventStreamPayloadHandlerProvider")
});