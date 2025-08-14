var dDB = E((uDB) => {
    Object.defineProperty(uDB, "__esModule", {
        value: !0
    });
    uDB.RawSha256 = void 0;
    var gE = Wz0(),
        jv6 = function() {
            function A() {
                this.state = Int32Array.from(gE.INIT), this.temp = new Int32Array(64), this.buffer = new Uint8Array(64), this.bufferLength = 0, this.bytesHashed = 0, this.finished = !1
            }
            return A.prototype.update = function(B) {
                if (this.finished) throw new Error("Attempted to update an already finished hash.");
                var Q = 0,
                    Z = B.byteLength;
                if (this.bytesHashed += Z, this.bytesHashed * 8 > gE.MAX_HASHABLE_LENGTH) throw new Error("Cannot hash more than 2^53 - 1 bits");
                while (Z > 0)
                    if (this.buffer[this.bufferLength++] = B[Q++], Z--, this.bufferLength === gE.BLOCK_SIZE) this.hashBuffer(), this.bufferLength = 0
            }, A.prototype.digest = function() {
                if (!this.finished) {
                    var B = this.bytesHashed * 8,
                        Q = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength),
                        Z = this.bufferLength;
                    if (Q.setUint8(this.bufferLength++, 128), Z % gE.BLOCK_SIZE >= gE.BLOCK_SIZE - 8) {
                        for (var D = this.bufferLength; D < gE.BLOCK_SIZE; D++) Q.setUint8(D, 0);
                        this.hashBuffer(), this.bufferLength = 0
                    }
                    for (var D = this.bufferLength; D < gE.BLOCK_SIZE - 8; D++) Q.setUint8(D, 0);
                    Q.setUint32(gE.BLOCK_SIZE - 8, Math.floor(B / 4294967296), !0), Q.setUint32(gE.BLOCK_SIZE - 4, B), this.hashBuffer(), this.finished = !0
                }
                var G = new Uint8Array(gE.DIGEST_LENGTH);
                for (var D = 0; D < 8; D++) G[D * 4] = this.state[D] >>> 24 & 255, G[D * 4 + 1] = this.state[D] >>> 16 & 255, G[D * 4 + 2] = this.state[D] >>> 8 & 255, G[D * 4 + 3] = this.state[D] >>> 0 & 255;
                return G
            }, A.prototype.hashBuffer = function() {
                var B = this,
                    Q = B.buffer,
                    Z = B.state,
                    D = Z[0],
                    G = Z[1],
                    F = Z[2],
                    I = Z[3],
                    Y = Z[4],
                    W = Z[5],
                    J = Z[6],
                    X = Z[7];
                for (var V = 0; V < gE.BLOCK_SIZE; V++) {
                    if (V < 16) this.temp[V] = (Q[V * 4] & 255) << 24 | (Q[V * 4 + 1] & 255) << 16 | (Q[V * 4 + 2] & 255) << 8 | Q[V * 4 + 3] & 255;
                    else {
                        var K = this.temp[V - 2],
                            C = (K >>> 17 | K << 15) ^ (K >>> 19 | K << 13) ^ K >>> 10;
                        K = this.temp[V - 15];
                        var H = (K >>> 7 | K << 25) ^ (K >>> 18 | K << 14) ^ K >>> 3;
                        this.temp[V] = (C + this.temp[V - 7] | 0) + (H + this.temp[V - 16] | 0)
                    }
                    var z = (((Y >>> 6 | Y << 26) ^ (Y >>> 11 | Y << 21) ^ (Y >>> 25 | Y << 7)) + (Y & W ^ ~Y & J) | 0) + (X + (gE.KEY[V] + this.temp[V] | 0) | 0) | 0,
                        $ = ((D >>> 2 | D << 30) ^ (D >>> 13 | D << 19) ^ (D >>> 22 | D << 10)) + (D & G ^ D & F ^ G & F) | 0;
                    X = J, J = W, W = Y, Y = I + z | 0, I = F, F = G, G = D, D = z + $ | 0
                }
                Z[0] += D, Z[1] += G, Z[2] += F, Z[3] += I, Z[4] += Y, Z[5] += W, Z[6] += J, Z[7] += X
            }, A
        }();
    uDB.RawSha256 = jv6
});