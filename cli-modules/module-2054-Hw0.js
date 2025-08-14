var Hw0 = E((cwB) => {
    Object.defineProperty(cwB, "__esModule", {
        value: !0
    });
    cwB.LoginTicket = void 0;
    class dwB {
        constructor(A, B) {
            this.envelope = A, this.payload = B
        }
        getEnvelope() {
            return this.envelope
        }
        getPayload() {
            return this.payload
        }
        getUserId() {
            let A = this.getPayload();
            if (A && A.sub) return A.sub;
            return null
        }
        getAttributes() {
            return {
                envelope: this.getEnvelope(),
                payload: this.getPayload()
            }
        }
    }
    cwB.LoginTicket = dwB
});