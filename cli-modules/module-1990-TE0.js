var TE0 = E((f23, rVB) => {
    var {
        defineProperty: L_1,
        getOwnPropertyDescriptor: Mp6,
        getOwnPropertyNames: Rp6
    } = Object, Op6 = Object.prototype.hasOwnProperty, AS = (A, B) => L_1(A, "name", {
        value: B,
        configurable: !0
    }), Tp6 = (A, B) => {
        for (var Q in B) L_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Pp6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Rp6(B))
                if (!Op6.call(A, D) && D !== Q) L_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Mp6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Sp6 = (A) => Pp6(L_1({}, "__esModule", {
        value: !0
    }), A), iVB = {};
    Tp6(iVB, {
        EventStreamCodec: () => dp6,
        HeaderMarshaller: () => nVB,
        Int64: () => N_1,
        MessageDecoderStream: () => cp6,
        MessageEncoderStream: () => lp6,
        SmithyMessageDecoderStream: () => pp6,
        SmithyMessageEncoderStream: () => ip6
    });
    rVB.exports = Sp6(iVB);
    var jp6 = q_1(),
        fm = Ey(),
        N_1 = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static {
                AS(this, "Int64")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) OE0(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) OE0(B);
                return parseInt(fm.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };

    function OE0(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    AS(OE0, "negate");
    var nVB = class {
            constructor(A, B) {
                this.toUtf8 = A, this.fromUtf8 = B
            }
            static {
                AS(this, "HeaderMarshaller")
            }
            format(A) {
                let B = [];
                for (let D of Object.keys(A)) {
                    let G = this.fromUtf8(D);
                    B.push(Uint8Array.from([G.byteLength]), G, this.formatHeaderValue(A[D]))
                }
                let Q = new Uint8Array(B.reduce((D, G) => D + G.byteLength, 0)),
                    Z = 0;
                for (let D of B) Q.set(D, Z), Z += D.byteLength;
                return Q
            }
            formatHeaderValue(A) {
                switch (A.type) {
                    case "boolean":
                        return Uint8Array.from([A.value ? 0 : 1]);
                    case "byte":
                        return Uint8Array.from([2, A.value]);
                    case "short":
                        let B = new DataView(new ArrayBuffer(3));
                        return B.setUint8(0, 3), B.setInt16(1, A.value, !1), new Uint8Array(B.buffer);
                    case "integer":
                        let Q = new DataView(new ArrayBuffer(5));
                        return Q.setUint8(0, 4), Q.setInt32(1, A.value, !1), new Uint8Array(Q.buffer);
                    case "long":
                        let Z = new Uint8Array(9);
                        return Z[0] = 5, Z.set(A.value.bytes, 1), Z;
                    case "binary":
                        let D = new DataView(new ArrayBuffer(3 + A.value.byteLength));
                        D.setUint8(0, 6), D.setUint16(1, A.value.byteLength, !1);
                        let G = new Uint8Array(D.buffer);
                        return G.set(A.value, 3), G;
                    case "string":
                        let F = this.fromUtf8(A.value),
                            I = new DataView(new ArrayBuffer(3 + F.byteLength));
                        I.setUint8(0, 7), I.setUint16(1, F.byteLength, !1);
                        let Y = new Uint8Array(I.buffer);
                        return Y.set(F, 3), Y;
                    case "timestamp":
                        let W = new Uint8Array(9);
                        return W[0] = 8, W.set(N_1.fromNumber(A.value.valueOf()).bytes, 1), W;
                    case "uuid":
                        if (!gp6.test(A.value)) throw new Error(`Invalid UUID received: ${A.value}`);
                        let J = new Uint8Array(17);
                        return J[0] = 9, J.set(fm.fromHex(A.value.replace(/\-/g, "")), 1), J
                }
            }
            parse(A) {
                let B = {},
                    Q = 0;
                while (Q < A.byteLength) {
                    let Z = A.getUint8(Q++),
                        D = this.toUtf8(new Uint8Array(A.buffer, A.byteOffset + Q, Z));
                    switch (Q += Z, A.getUint8(Q++)) {
                        case 0:
                            B[D] = {
                                type: pVB,
                                value: !0
                            };
                            break;
                        case 1:
                            B[D] = {
                                type: pVB,
                                value: !1
                            };
                            break;
                        case 2:
                            B[D] = {
                                type: yp6,
                                value: A.getInt8(Q++)
                            };
                            break;
                        case 3:
                            B[D] = {
                                type: kp6,
                                value: A.getInt16(Q, !1)
                            }, Q += 2;
                            break;
                        case 4:
                            B[D] = {
                                type: _p6,
                                value: A.getInt32(Q, !1)
                            }, Q += 4;
                            break;
                        case 5:
                            B[D] = {
                                type: xp6,
                                value: new N_1(new Uint8Array(A.buffer, A.byteOffset + Q, 8))
                            }, Q += 8;
                            break;
                        case 6:
                            let G = A.getUint16(Q, !1);
                            Q += 2, B[D] = {
                                type: vp6,
                                value: new Uint8Array(A.buffer, A.byteOffset + Q, G)
                            }, Q += G;
                            break;
                        case 7:
                            let F = A.getUint16(Q, !1);
                            Q += 2, B[D] = {
                                type: bp6,
                                value: this.toUtf8(new Uint8Array(A.buffer, A.byteOffset + Q, F))
                            }, Q += F;
                            break;
                        case 8:
                            B[D] = {
                                type: fp6,
                                value: new Date(new N_1(new Uint8Array(A.buffer, A.byteOffset + Q, 8)).valueOf())
                            }, Q += 8;
                            break;
                        case 9:
                            let I = new Uint8Array(A.buffer, A.byteOffset + Q, 16);
                            Q += 16, B[D] = {
                                type: hp6,
                                value: `${fm.toHex(I.subarray(0,4))}-${fm.toHex(I.subarray(4,6))}-${fm.toHex(I.subarray(6,8))}-${fm.toHex(I.subarray(8,10))}-${fm.toHex(I.subarray(10))}`
                            };
                            break;
                        default:
                            throw new Error("Unrecognized header type tag")
                    }
                }
                return B
            }
        },
        pVB = "boolean",
        yp6 = "byte",
        kp6 = "short",
        _p6 = "integer",
        xp6 = "long",
        vp6 = "binary",
        bp6 = "string",
        fp6 = "timestamp",
        hp6 = "uuid",
        gp6 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        up6 = q_1(),
        aVB = 4,
        tx = aVB * 2,
        hm = 4,
        mp6 = tx + hm * 2;

    function sVB({
        byteLength: A,
        byteOffset: B,
        buffer: Q
    }) {
        if (A < mp6) throw new Error("Provided message too short to accommodate event stream message overhead");
        let Z = new DataView(Q, B, A),
            D = Z.getUint32(0, !1);
        if (A !== D) throw new Error("Reported message length does not match received message length");
        let G = Z.getUint32(aVB, !1),
            F = Z.getUint32(tx, !1),
            I = Z.getUint32(A - hm, !1),
            Y = new up6.Crc32().update(new Uint8Array(Q, B, tx));
        if (F !== Y.digest()) throw new Error(`The prelude checksum specified in the message (${F}) does not match the calculated CRC32 checksum (${Y.digest()})`);
        if (Y.update(new Uint8Array(Q, B + tx, A - (tx + hm))), I !== Y.digest()) throw new Error(`The message checksum (${Y.digest()}) did not match the expected value of ${I}`);
        return {
            headers: new DataView(Q, B + tx + hm, G),
            body: new Uint8Array(Q, B + tx + hm + G, D - G - (tx + hm + hm))
        }
    }
    AS(sVB, "splitMessage");
    var dp6 = class {
            static {
                AS(this, "EventStreamCodec")
            }
            constructor(A, B) {
                this.headerMarshaller = new nVB(A, B), this.messageBuffer = [], this.isEndOfStream = !1
            }
            feed(A) {
                this.messageBuffer.push(this.decode(A))
            }
            endOfStream() {
                this.isEndOfStream = !0
            }
            getMessage() {
                let A = this.messageBuffer.pop(),
                    B = this.isEndOfStream;
                return {
                    getMessage() {
                        return A
                    },
                    isEndOfStream() {
                        return B
                    }
                }
            }
            getAvailableMessages() {
                let A = this.messageBuffer;
                this.messageBuffer = [];
                let B = this.isEndOfStream;
                return {
                    getMessages() {
                        return A
                    },
                    isEndOfStream() {
                        return B
                    }
                }
            }
            encode({
                headers: A,
                body: B
            }) {
                let Q = this.headerMarshaller.format(A),
                    Z = Q.byteLength + B.byteLength + 16,
                    D = new Uint8Array(Z),
                    G = new DataView(D.buffer, D.byteOffset, D.byteLength),
                    F = new jp6.Crc32;
                return G.setUint32(0, Z, !1), G.setUint32(4, Q.byteLength, !1), G.setUint32(8, F.update(D.subarray(0, 8)).digest(), !1), D.set(Q, 12), D.set(B, Q.byteLength + 12), G.setUint32(Z - 4, F.update(D.subarray(8, Z - 4)).digest(), !1), D
            }
            decode(A) {
                let {
                    headers: B,
                    body: Q
                } = sVB(A);
                return {
                    headers: this.headerMarshaller.parse(B),
                    body: Q
                }
            }
            formatHeaders(A) {
                return this.headerMarshaller.format(A)
            }
        },
        cp6 = class {
            constructor(A) {
                this.options = A
            }
            static {
                AS(this, "MessageDecoderStream")
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let A of this.options.inputStream) yield this.options.decoder.decode(A)
            }
        },
        lp6 = class {
            constructor(A) {
                this.options = A
            }
            static {
                AS(this, "MessageEncoderStream")
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let A of this.options.messageStream) yield this.options.encoder.encode(A);
                if (this.options.includeEndFrame) yield new Uint8Array(0)
            }
        },
        pp6 = class {
            constructor(A) {
                this.options = A
            }
            static {
                AS(this, "SmithyMessageDecoderStream")
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let A of this.options.messageStream) {
                    let B = await this.options.deserializer(A);
                    if (B === void 0) continue;
                    yield B
                }
            }
        },
        ip6 = class {
            constructor(A) {
                this.options = A
            }
            static {
                AS(this, "SmithyMessageEncoderStream")
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let A of this.options.inputStream) yield this.options.serializer(A)
            }
        }
});