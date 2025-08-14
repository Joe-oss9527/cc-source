var Kn1 = E((q1A) => {
    Object.defineProperty(q1A, "__esModule", {
        value: !0
    });
    q1A.ByteArrayCollector = void 0;
    class $1A {
        constructor(A) {
            this.allocByteArray = A, this.byteLength = 0, this.byteArrays = []
        }
        push(A) {
            this.byteArrays.push(A), this.byteLength += A.byteLength
        }
        flush() {
            if (this.byteArrays.length === 1) {
                let Q = this.byteArrays[0];
                return this.reset(), Q
            }
            let A = this.allocByteArray(this.byteLength),
                B = 0;
            for (let Q = 0; Q < this.byteArrays.length; ++Q) {
                let Z = this.byteArrays[Q];
                A.set(Z, B), B += Z.byteLength
            }
            return this.reset(), A
        }
        reset() {
            this.byteArrays = [], this.byteLength = 0
        }
    }
    q1A.ByteArrayCollector = $1A
});