var ft2 = E((vt2) => {
    Object.defineProperty(vt2, "__esModule", {
        value: !0
    });
    vt2.CompressionFilterFactory = vt2.CompressionFilter = void 0;
    var sP1 = W1("zlib"),
        jt2 = TX0(),
        bt = b6(),
        _E6 = PX0(),
        xE6 = G7(),
        vE6 = (A) => {
            return typeof A === "number" && typeof jt2.CompressionAlgorithms[A] === "string"
        };
    class V71 {
        async writeMessage(A, B) {
            let Q = A;
            if (B) Q = await this.compressMessage(Q);
            let Z = Buffer.allocUnsafe(Q.length + 5);
            return Z.writeUInt8(B ? 1 : 0, 0), Z.writeUInt32BE(Q.length, 1), Q.copy(Z, 5), Z
        }
        async readMessage(A) {
            let B = A.readUInt8(0) === 1,
                Q = A.slice(5);
            if (B) Q = await this.decompressMessage(Q);
            return Q
        }
    }
    class ft extends V71 {
        async compressMessage(A) {
            return A
        }
        async writeMessage(A, B) {
            let Q = Buffer.allocUnsafe(A.length + 5);
            return Q.writeUInt8(0, 0), Q.writeUInt32BE(A.length, 1), A.copy(Q, 5), Q
        }
        decompressMessage(A) {
            return Promise.reject(new Error('Received compressed message but "grpc-encoding" header was identity'))
        }
    }
    class yt2 extends V71 {
        constructor(A) {
            super();
            this.maxRecvMessageLength = A
        }
        compressMessage(A) {
            return new Promise((B, Q) => {
                sP1.deflate(A, (Z, D) => {
                    if (Z) Q(Z);
                    else B(D)
                })
            })
        }
        decompressMessage(A) {
            return new Promise((B, Q) => {
                let Z = 0,
                    D = [],
                    G = sP1.createInflate();
                G.on("data", (F) => {
                    if (D.push(F), Z += F.byteLength, this.maxRecvMessageLength !== -1 && Z > this.maxRecvMessageLength) G.destroy(), Q({
                        code: bt.Status.RESOURCE_EXHAUSTED,
                        details: `Received message that decompresses to a size larger than ${this.maxRecvMessageLength}`
                    })
                }), G.on("end", () => {
                    B(Buffer.concat(D))
                }), G.write(A), G.end()
            })
        }
    }
    class kt2 extends V71 {
        constructor(A) {
            super();
            this.maxRecvMessageLength = A
        }
        compressMessage(A) {
            return new Promise((B, Q) => {
                sP1.gzip(A, (Z, D) => {
                    if (Z) Q(Z);
                    else B(D)
                })
            })
        }
        decompressMessage(A) {
            return new Promise((B, Q) => {
                let Z = 0,
                    D = [],
                    G = sP1.createGunzip();
                G.on("data", (F) => {
                    if (D.push(F), Z += F.byteLength, this.maxRecvMessageLength !== -1 && Z > this.maxRecvMessageLength) G.destroy(), Q({
                        code: bt.Status.RESOURCE_EXHAUSTED,
                        details: `Received message that decompresses to a size larger than ${this.maxRecvMessageLength}`
                    })
                }), G.on("end", () => {
                    B(Buffer.concat(D))
                }), G.write(A), G.end()
            })
        }
    }
    class _t2 extends V71 {
        constructor(A) {
            super();
            this.compressionName = A
        }
        compressMessage(A) {
            return Promise.reject(new Error(`Received message compressed with unsupported compression method ${this.compressionName}`))
        }
        decompressMessage(A) {
            return Promise.reject(new Error(`Compression method not supported: ${this.compressionName}`))
        }
    }

    function St2(A, B) {
        switch (A) {
            case "identity":
                return new ft;
            case "deflate":
                return new yt2(B);
            case "gzip":
                return new kt2(B);
            default:
                return new _t2(A)
        }
    }
    class SX0 extends _E6.BaseFilter {
        constructor(A, B) {
            var Q, Z, D;
            super();
            this.sharedFilterConfig = B, this.sendCompression = new ft, this.receiveCompression = new ft, this.currentCompressionAlgorithm = "identity";
            let G = A["grpc.default_compression_algorithm"];
            if (this.maxReceiveMessageLength = (Q = A["grpc.max_receive_message_length"]) !== null && Q !== void 0 ? Q : bt.DEFAULT_MAX_RECEIVE_MESSAGE_LENGTH, this.maxSendMessageLength = (Z = A["grpc.max_send_message_length"]) !== null && Z !== void 0 ? Z : bt.DEFAULT_MAX_SEND_MESSAGE_LENGTH, G !== void 0)
                if (vE6(G)) {
                    let F = jt2.CompressionAlgorithms[G],
                        I = (D = B.serverSupportedEncodingHeader) === null || D === void 0 ? void 0 : D.split(",");
                    if (!I || I.includes(F)) this.currentCompressionAlgorithm = F, this.sendCompression = St2(this.currentCompressionAlgorithm, -1)
                } else xE6.log(bt.LogVerbosity.ERROR, `Invalid value provided for grpc.default_compression_algorithm option: ${G}`)
        }
        async sendMetadata(A) {
            let B = await A;
            if (B.set("grpc-accept-encoding", "identity,deflate,gzip"), B.set("accept-encoding", "identity"), this.currentCompressionAlgorithm === "identity") B.remove("grpc-encoding");
            else B.set("grpc-encoding", this.currentCompressionAlgorithm);
            return B
        }
        receiveMetadata(A) {
            let B = A.get("grpc-encoding");
            if (B.length > 0) {
                let Z = B[0];
                if (typeof Z === "string") this.receiveCompression = St2(Z, this.maxReceiveMessageLength)
            }
            A.remove("grpc-encoding");
            let Q = A.get("grpc-accept-encoding")[0];
            if (Q) {
                if (this.sharedFilterConfig.serverSupportedEncodingHeader = Q, !Q.split(",").includes(this.currentCompressionAlgorithm)) this.sendCompression = new ft, this.currentCompressionAlgorithm = "identity"
            }
            return A.remove("grpc-accept-encoding"), A
        }
        async sendMessage(A) {
            var B;
            let Q = await A;
            if (this.maxSendMessageLength !== -1 && Q.message.length > this.maxSendMessageLength) throw {
                code: bt.Status.RESOURCE_EXHAUSTED,
                details: `Attempted to send message with a size larger than ${this.maxSendMessageLength}`
            };
            let Z;
            if (this.sendCompression instanceof ft) Z = !1;
            else Z = (((B = Q.flags) !== null && B !== void 0 ? B : 0) & 2) === 0;
            return {
                message: await this.sendCompression.writeMessage(Q.message, Z),
                flags: Q.flags
            }
        }
        async receiveMessage(A) {
            return this.receiveCompression.readMessage(await A)
        }
    }
    vt2.CompressionFilter = SX0;
    class xt2 {
        constructor(A, B) {
            this.options = B, this.sharedFilterConfig = {}
        }
        createFilter() {
            return new SX0(this.options, this.sharedFilterConfig)
        }
    }
    vt2.CompressionFilterFactory = xt2
});