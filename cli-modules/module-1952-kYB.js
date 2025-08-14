var kYB = E((iA3, yYB) => {
    var {
        defineProperty: uk1,
        getOwnPropertyDescriptor: ug6,
        getOwnPropertyNames: mg6
    } = Object, dg6 = Object.prototype.hasOwnProperty, eP = (A, B) => uk1(A, "name", {
        value: B,
        configurable: !0
    }), cg6 = (A, B) => {
        for (var Q in B) uk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, lg6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of mg6(B))
                if (!dg6.call(A, D) && D !== Q) uk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ug6(B, D)) || Z.enumerable
                })
        }
        return A
    }, pg6 = (A) => lg6(uk1({}, "__esModule", {
        value: !0
    }), A), $YB = {};
    cg6($YB, {
        EventStreamCodec: () => Du6,
        HeaderMarshaller: () => LYB,
        Int64: () => gk1,
        MessageDecoderStream: () => Gu6,
        MessageEncoderStream: () => Fu6,
        SmithyMessageDecoderStream: () => Iu6,
        SmithyMessageEncoderStream: () => Yu6
    });
    yYB.exports = pg6($YB);
    var ig6 = fk1(),
        xm = UYB(),
        qYB = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) hz0(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) hz0(B);
                return parseInt(xm.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };
    eP(qYB, "Int64");
    var gk1 = qYB;

    function hz0(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    eP(hz0, "negate");
    var NYB = class A {
        constructor(B, Q) {
            this.toUtf8 = B, this.fromUtf8 = Q
        }
        format(B) {
            let Q = [];
            for (let G of Object.keys(B)) {
                let F = this.fromUtf8(G);
                Q.push(Uint8Array.from([F.byteLength]), F, this.formatHeaderValue(B[G]))
            }
            let Z = new Uint8Array(Q.reduce((G, F) => G + F.byteLength, 0)),
                D = 0;
            for (let G of Q) Z.set(G, D), D += G.byteLength;
            return Z
        }
        formatHeaderValue(B) {
            switch (B.type) {
                case "boolean":
                    return Uint8Array.from([B.value ? 0 : 1]);
                case "byte":
                    return Uint8Array.from([2, B.value]);
                case "short":
                    let Q = new DataView(new ArrayBuffer(3));
                    return Q.setUint8(0, 3), Q.setInt16(1, B.value, !1), new Uint8Array(Q.buffer);
                case "integer":
                    let Z = new DataView(new ArrayBuffer(5));
                    return Z.setUint8(0, 4), Z.setInt32(1, B.value, !1), new Uint8Array(Z.buffer);
                case "long":
                    let D = new Uint8Array(9);
                    return D[0] = 5, D.set(B.value.bytes, 1), D;
                case "binary":
                    let G = new DataView(new ArrayBuffer(3 + B.value.byteLength));
                    G.setUint8(0, 6), G.setUint16(1, B.value.byteLength, !1);
                    let F = new Uint8Array(G.buffer);
                    return F.set(B.value, 3), F;
                case "string":
                    let I = this.fromUtf8(B.value),
                        Y = new DataView(new ArrayBuffer(3 + I.byteLength));
                    Y.setUint8(0, 7), Y.setUint16(1, I.byteLength, !1);
                    let W = new Uint8Array(Y.buffer);
                    return W.set(I, 3), W;
                case "timestamp":
                    let J = new Uint8Array(9);
                    return J[0] = 8, J.set(gk1.fromNumber(B.value.valueOf()).bytes, 1), J;
                case "uuid":
                    if (!Bu6.test(B.value)) throw new Error(`Invalid UUID received: ${B.value}`);
                    let X = new Uint8Array(17);
                    return X[0] = 9, X.set(xm.fromHex(B.value.replace(/\-/g, "")), 1), X
            }
        }
        parse(B) {
            let Q = {},
                Z = 0;
            while (Z < B.byteLength) {
                let D = B.getUint8(Z++),
                    G = this.toUtf8(new Uint8Array(B.buffer, B.byteOffset + Z, D));
                switch (Z += D, B.getUint8(Z++)) {
                    case 0:
                        Q[G] = {
                            type: wYB,
                            value: !0
                        };
                        break;
                    case 1:
                        Q[G] = {
                            type: wYB,
                            value: !1
                        };
                        break;
                    case 2:
                        Q[G] = {
                            type: ng6,
                            value: B.getInt8(Z++)
                        };
                        break;
                    case 3:
                        Q[G] = {
                            type: ag6,
                            value: B.getInt16(Z, !1)
                        }, Z += 2;
                        break;
                    case 4:
                        Q[G] = {
                            type: sg6,
                            value: B.getInt32(Z, !1)
                        }, Z += 4;
                        break;
                    case 5:
                        Q[G] = {
                            type: rg6,
                            value: new gk1(new Uint8Array(B.buffer, B.byteOffset + Z, 8))
                        }, Z += 8;
                        break;
                    case 6:
                        let F = B.getUint16(Z, !1);
                        Z += 2, Q[G] = {
                            type: og6,
                            value: new Uint8Array(B.buffer, B.byteOffset + Z, F)
                        }, Z += F;
                        break;
                    case 7:
                        let I = B.getUint16(Z, !1);
                        Z += 2, Q[G] = {
                            type: tg6,
                            value: this.toUtf8(new Uint8Array(B.buffer, B.byteOffset + Z, I))
                        }, Z += I;
                        break;
                    case 8:
                        Q[G] = {
                            type: eg6,
                            value: new Date(new gk1(new Uint8Array(B.buffer, B.byteOffset + Z, 8)).valueOf())
                        }, Z += 8;
                        break;
                    case 9:
                        let Y = new Uint8Array(B.buffer, B.byteOffset + Z, 16);
                        Z += 16, Q[G] = {
                            type: Au6,
                            value: `${xm.toHex(Y.subarray(0,4))}-${xm.toHex(Y.subarray(4,6))}-${xm.toHex(Y.subarray(6,8))}-${xm.toHex(Y.subarray(8,10))}-${xm.toHex(Y.subarray(10))}`
                        };
                        break;
                    default:
                        throw new Error("Unrecognized header type tag")
                }
            }
            return Q
        }
    };
    eP(NYB, "HeaderMarshaller");
    var LYB = NYB,
        wYB = "boolean",
        ng6 = "byte",
        ag6 = "short",
        sg6 = "integer",
        rg6 = "long",
        og6 = "binary",
        tg6 = "string",
        eg6 = "timestamp",
        Au6 = "uuid",
        Bu6 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        Qu6 = fk1(),
        MYB = 4,
        sx = MYB * 2,
        vm = 4,
        Zu6 = sx + vm * 2;

    function RYB({
        byteLength: A,
        byteOffset: B,
        buffer: Q
    }) {
        if (A < Zu6) throw new Error("Provided message too short to accommodate event stream message overhead");
        let Z = new DataView(Q, B, A),
            D = Z.getUint32(0, !1);
        if (A !== D) throw new Error("Reported message length does not match received message length");
        let G = Z.getUint32(MYB, !1),
            F = Z.getUint32(sx, !1),
            I = Z.getUint32(A - vm, !1),
            Y = new Qu6.Crc32().update(new Uint8Array(Q, B, sx));
        if (F !== Y.digest()) throw new Error(`The prelude checksum specified in the message (${F}) does not match the calculated CRC32 checksum (${Y.digest()})`);
        if (Y.update(new Uint8Array(Q, B + sx, A - (sx + vm))), I !== Y.digest()) throw new Error(`The message checksum (${Y.digest()}) did not match the expected value of ${I}`);
        return {
            headers: new DataView(Q, B + sx + vm, G),
            body: new Uint8Array(Q, B + sx + vm + G, D - G - (sx + vm + vm))
        }
    }
    eP(RYB, "splitMessage");
    var OYB = class A {
        constructor(B, Q) {
            this.headerMarshaller = new LYB(B, Q), this.messageBuffer = [], this.isEndOfStream = !1
        }
        feed(B) {
            this.messageBuffer.push(this.decode(B))
        }
        endOfStream() {
            this.isEndOfStream = !0
        }
        getMessage() {
            let B = this.messageBuffer.pop(),
                Q = this.isEndOfStream;
            return {
                getMessage() {
                    return B
                },
                isEndOfStream() {
                    return Q
                }
            }
        }
        getAvailableMessages() {
            let B = this.messageBuffer;
            this.messageBuffer = [];
            let Q = this.isEndOfStream;
            return {
                getMessages() {
                    return B
                },
                isEndOfStream() {
                    return Q
                }
            }
        }
        encode({
            headers: B,
            body: Q
        }) {
            let Z = this.headerMarshaller.format(B),
                D = Z.byteLength + Q.byteLength + 16,
                G = new Uint8Array(D),
                F = new DataView(G.buffer, G.byteOffset, G.byteLength),
                I = new ig6.Crc32;
            return F.setUint32(0, D, !1), F.setUint32(4, Z.byteLength, !1), F.setUint32(8, I.update(G.subarray(0, 8)).digest(), !1), G.set(Z, 12), G.set(Q, Z.byteLength + 12), F.setUint32(D - 4, I.update(G.subarray(8, D - 4)).digest(), !1), G
        }
        decode(B) {
            let {
                headers: Q,
                body: Z
            } = RYB(B);
            return {
                headers: this.headerMarshaller.parse(Q),
                body: Z
            }
        }
        formatHeaders(B) {
            return this.headerMarshaller.format(B)
        }
    };
    eP(OYB, "EventStreamCodec");
    var Du6 = OYB,
        TYB = class A {
            constructor(B) {
                this.options = B
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let B of this.options.inputStream) yield this.options.decoder.decode(B)
            }
        };
    eP(TYB, "MessageDecoderStream");
    var Gu6 = TYB,
        PYB = class A {
            constructor(B) {
                this.options = B
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let B of this.options.messageStream) yield this.options.encoder.encode(B);
                if (this.options.includeEndFrame) yield new Uint8Array(0)
            }
        };
    eP(PYB, "MessageEncoderStream");
    var Fu6 = PYB,
        SYB = class A {
            constructor(B) {
                this.options = B
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let B of this.options.messageStream) {
                    let Q = await this.options.deserializer(B);
                    if (Q === void 0) continue;
                    yield Q
                }
            }
        };
    eP(SYB, "SmithyMessageDecoderStream");
    var Iu6 = SYB,
        jYB = class A {
            constructor(B) {
                this.options = B
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let B of this.options.inputStream) yield this.options.serializer(B)
            }
        };
    eP(jYB, "SmithyMessageEncoderStream");
    var Yu6 = jYB
});