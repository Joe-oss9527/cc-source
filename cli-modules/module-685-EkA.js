var EkA = E((C65, zkA) => {
    var {
        Transform: AbQ
    } = W1("node:stream"), {
        isASCIINumber: KkA,
        isValidLastEventId: CkA
    } = G20(), DT = [239, 187, 191];
    class HkA extends AbQ {
        state = null;
        checkBOM = !0;
        crlfCheck = !1;
        eventEndCheck = !1;
        buffer = null;
        pos = 0;
        event = {
            data: void 0,
            event: void 0,
            id: void 0,
            retry: void 0
        };
        constructor(A = {}) {
            A.readableObjectMode = !0;
            super(A);
            if (this.state = A.eventSourceSettings || {}, A.push) this.push = A.push
        }
        _transform(A, B, Q) {
            if (A.length === 0) {
                Q();
                return
            }
            if (this.buffer) this.buffer = Buffer.concat([this.buffer, A]);
            else this.buffer = A;
            if (this.checkBOM) switch (this.buffer.length) {
                case 1:
                    if (this.buffer[0] === DT[0]) {
                        Q();
                        return
                    }
                    this.checkBOM = !1, Q();
                    return;
                case 2:
                    if (this.buffer[0] === DT[0] && this.buffer[1] === DT[1]) {
                        Q();
                        return
                    }
                    this.checkBOM = !1;
                    break;
                case 3:
                    if (this.buffer[0] === DT[0] && this.buffer[1] === DT[1] && this.buffer[2] === DT[2]) {
                        this.buffer = Buffer.alloc(0), this.checkBOM = !1, Q();
                        return
                    }
                    this.checkBOM = !1;
                    break;
                default:
                    if (this.buffer[0] === DT[0] && this.buffer[1] === DT[1] && this.buffer[2] === DT[2]) this.buffer = this.buffer.subarray(3);
                    this.checkBOM = !1;
                    break
            }
            while (this.pos < this.buffer.length) {
                if (this.eventEndCheck) {
                    if (this.crlfCheck) {
                        if (this.buffer[this.pos] === 10) {
                            this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.crlfCheck = !1;
                            continue
                        }
                        this.crlfCheck = !1
                    }
                    if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
                        if (this.buffer[this.pos] === 13) this.crlfCheck = !0;
                        if (this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.event.data !== void 0 || this.event.event || this.event.id || this.event.retry) this.processEvent(this.event);
                        this.clearEvent();
                        continue
                    }
                    this.eventEndCheck = !1;
                    continue
                }
                if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
                    if (this.buffer[this.pos] === 13) this.crlfCheck = !0;
                    this.parseLine(this.buffer.subarray(0, this.pos), this.event), this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.eventEndCheck = !0;
                    continue
                }
                this.pos++
            }
            Q()
        }
        parseLine(A, B) {
            if (A.length === 0) return;
            let Q = A.indexOf(58);
            if (Q === 0) return;
            let Z = "",
                D = "";
            if (Q !== -1) {
                Z = A.subarray(0, Q).toString("utf8");
                let G = Q + 1;
                if (A[G] === 32) ++G;
                D = A.subarray(G).toString("utf8")
            } else Z = A.toString("utf8"), D = "";
            switch (Z) {
                case "data":
                    if (B[Z] === void 0) B[Z] = D;
                    else B[Z] += `
${D}`;
                    break;
                case "retry":
                    if (KkA(D)) B[Z] = D;
                    break;
                case "id":
                    if (CkA(D)) B[Z] = D;
                    break;
                case "event":
                    if (D.length > 0) B[Z] = D;
                    break
            }
        }
        processEvent(A) {
            if (A.retry && KkA(A.retry)) this.state.reconnectionTime = parseInt(A.retry, 10);
            if (A.id && CkA(A.id)) this.state.lastEventId = A.id;
            if (A.data !== void 0) this.push({
                type: A.event || "message",
                options: {
                    data: A.data,
                    lastEventId: this.state.lastEventId,
                    origin: this.state.origin
                }
            })
        }
        clearEvent() {
            this.event = {
                data: void 0,
                event: void 0,
                id: void 0,
                retry: void 0
            }
        }
    }
    zkA.exports = {
        EventSourceStream: HkA
    }
});